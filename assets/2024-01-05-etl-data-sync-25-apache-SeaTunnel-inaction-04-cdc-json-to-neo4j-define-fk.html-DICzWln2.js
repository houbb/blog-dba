import{_ as n}from"./plugin-vue_export-helper-DlAUqK2U.js";import{c as a,a as i,o as e}from"./app-CV_XYzD-.js";const l={};function p(d,s){return e(),a("div",null,s[0]||(s[0]=[i(`<h1 id="拓展阅读" tabindex="-1"><a class="header-anchor" href="#拓展阅读"><span>拓展阅读</span></a></h1><p><a href="https://houbb.github.io/2024/01/05/etl-data-sync-10-apache-SeaTunnel-connector-v2-source-mysql-cdc" target="_blank" rel="noopener noreferrer">ETL-10-apache SeaTunnel Connector v2 source mysql cdc</a></p><p><a href="https://houbb.github.io/2021/08/29/mysql-binlog" target="_blank" rel="noopener noreferrer">mysql binlog</a></p><h1 id="说明" tabindex="-1"><a class="header-anchor" href="#说明"><span>说明</span></a></h1><p>mysql cdc json 格式，发送到 neo4j 持久化。</p><p>同时支持外键。</p><h2 id="准备" tabindex="-1"><a class="header-anchor" href="#准备"><span>准备</span></a></h2><blockquote><p><a href="https://houbb.github.io/2021/08/29/mysql-binlog" target="_blank" rel="noopener noreferrer">mysql binlog windows10 环境的开启和解析笔记</a></p></blockquote><blockquote><p><a href="https://houbb.github.io/2024/01/05/etl-data-sync-mysql-install-wsl-intro" target="_blank" rel="noopener noreferrer">database mysql install on windows10 WSL</a></p></blockquote><p>这里我们定义一个拥有 binlog 权限的账户；</p><div class="language-sql line-numbers-mode" data-highlighter="shiki" data-ext="sql" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">CREATE</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> USER</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> &#39;</span><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">admin</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">&#39;@</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">&#39;%&#39;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> IDENTIFIED </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">BY</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> &#39;123456&#39;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">;</span></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">GRANT</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> ALL PRIVILEGES </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">ON</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> *.* </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">TO</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> &#39;admin&#39;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">@</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">&#39;%&#39;</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> WITH</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> GRANT</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> OPTION</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">;</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">flush privileges;</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>确认开启了 binlog</p><div class="language-sql line-numbers-mode" data-highlighter="shiki" data-ext="sql" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">mysql</span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">&gt;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> show variables </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">where</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> variable_name </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">in</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> (</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">&#39;log_bin&#39;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">, </span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">&#39;binlog_format&#39;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">, </span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">&#39;binlog_row_image&#39;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">, </span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">&#39;gtid_mode&#39;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">, </span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">&#39;enforce_gtid_consistency&#39;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">);</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">+</span><span style="--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;">--------------------------+-------+</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">| Variable_name            | </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">Value</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> |</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">+</span><span style="--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;">--------------------------+-------+</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">| binlog_format            | </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">ROW</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">   |</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">| binlog_row_image         | FULL  |</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">| enforce_gtid_consistency | </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">ON</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    |</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">| gtid_mode                | </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">ON</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    |</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">| log_bin                  | </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">ON</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    |</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">+</span><span style="--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;">--------------------------+-------+</span></span>
<span class="line"><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">5</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> rows</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> in</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> set</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">, </span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">1</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> warning (</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">0</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">.</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">00</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> sec)</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="初始化表" tabindex="-1"><a class="header-anchor" href="#初始化表"><span>初始化表</span></a></h2><p>我们模拟从源头库迁移到目标库。</p><h3 id="源头库" tabindex="-1"><a class="header-anchor" href="#源头库"><span>源头库</span></a></h3><div class="language-sql line-numbers-mode" data-highlighter="shiki" data-ext="sql" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">use</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> test;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">CREATE</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> TABLE</span><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;"> users</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">(</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    id       </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">INT</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> PRIMARY KEY</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">,</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    username </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">VARCHAR</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">(</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">255</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">) </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">NOT NULL</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">,</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    email    </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">VARCHAR</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">(</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">255</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">) </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">NOT NULL</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">);</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">CREATE</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> TABLE</span><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;"> user_extra</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">(</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    user_id   </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">INT</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> PRIMARY KEY</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">,</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    full_name </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">VARCHAR</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">(</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">255</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">),</span></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">    address</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">   VARCHAR</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">(</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">255</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">),</span></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">    FOREIGN KEY</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> (user_id) </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">REFERENCES</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> users (id) </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">ON DELETE CASCADE</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">);</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">insert into</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> users(id, username, email) </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">values</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> (</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">1</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">, </span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">&#39;u-1&#39;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">, </span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">&#39;1@qq.com&#39;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">);</span></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">insert into</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> user_extra(user_id, full_name, </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">address</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">) </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">values</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> (</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">1</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">, </span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">&#39;user-1&#39;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">, </span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">&#39;藏剑山庄&#39;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">);</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>数据确认：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>mysql&gt; select * from users;</span></span>
<span class="line"><span>+----+----------+----------+</span></span>
<span class="line"><span>| id | username | email    |</span></span>
<span class="line"><span>+----+----------+----------+</span></span>
<span class="line"><span>|  1 | u-1      | 1@qq.com |</span></span>
<span class="line"><span>+----+----------+----------+</span></span>
<span class="line"><span>1 row in set (0.00 sec)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>mysql&gt; select * from user_extra;</span></span>
<span class="line"><span>+---------+-----------+--------------+</span></span>
<span class="line"><span>| user_id | full_name | address      |</span></span>
<span class="line"><span>+---------+-----------+--------------+</span></span>
<span class="line"><span>|       1 | user-1    | 藏剑山庄     |</span></span>
<span class="line"><span>+---------+-----------+--------------+</span></span>
<span class="line"><span>1 row in set (0.00 sec)</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="同步脚本" tabindex="-1"><a class="header-anchor" href="#同步脚本"><span>同步脚本</span></a></h2><p>针对 2 张表的增+删+改，包含外键的处理。</p><p>对应 mysql-to-neo4j 版本为 v0.12.0</p><ul><li>allInOne-CDC-JSON-STREAMING.conf</li></ul><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span># Defining the runtime environment</span></span>
<span class="line"><span>env {</span></span>
<span class="line"><span>  # You can set flink configuration here</span></span>
<span class="line"><span>  parallelism = 1</span></span>
<span class="line"><span>  job.mode = &quot;STREAMING&quot;</span></span>
<span class="line"><span>  job.name = &quot;allInOne-CDC-JSON-STREAMING&quot;</span></span>
<span class="line"><span>  checkpoint.interval = 10000</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>source{</span></span>
<span class="line"><span>    MySQL-CDC {</span></span>
<span class="line"><span>        base-url = &quot;jdbc:mysql://127.0.0.1:3306/test?useSSL=false&amp;serverTimezone=Asia/Shanghai&quot;</span></span>
<span class="line"><span>        driver = &quot;com.mysql.jdbc.Driver&quot;</span></span>
<span class="line"><span>        username = &quot;admin&quot;</span></span>
<span class="line"><span>        password = &quot;123456&quot;</span></span>
<span class="line"><span>        table-names = [&quot;test.users&quot;, &quot;test.user_extra&quot;]</span></span>
<span class="line"><span></span></span>
<span class="line"><span>        startup.mode = &quot;initial&quot;</span></span>
<span class="line"><span>        format = compatible_debezium_json</span></span>
<span class="line"><span>        debezium = {</span></span>
<span class="line"><span>           # include schema into kafka message</span></span>
<span class="line"><span>           key.converter.schemas.enable = false</span></span>
<span class="line"><span>           value.converter.schemas.enable = false</span></span>
<span class="line"><span>           # include dd1</span></span>
<span class="line"><span>           include.schema.changes = false</span></span>
<span class="line"><span>           # topic.prefix</span></span>
<span class="line"><span>           database.server.name = &quot;merge&quot;</span></span>
<span class="line"><span>        }</span></span>
<span class="line"><span>        result_table_name=&quot;allInOne-CDC-JSON-result&quot;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span></span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>transform {</span></span>
<span class="line"><span>    # If you would like to get more information about how to configure seatunnel and see full list of transform plugins,</span></span>
<span class="line"><span>    # please go to https://seatunnel.apache.org/docs/transform-v2/sql</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>sink {</span></span>
<span class="line"><span>    MysqlToNeo4j {</span></span>
<span class="line"><span>            source_table_name = &quot;allInOne-CDC-JSON-result&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>            uri = &quot;bolt://localhost:7687&quot;</span></span>
<span class="line"><span>            username = &quot;neo4j&quot;</span></span>
<span class="line"><span>            password = &quot;12345678&quot;</span></span>
<span class="line"><span>            database = &quot;neo4j&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>            max_transaction_retry_time = 30000</span></span>
<span class="line"><span>            max_connection_timeout = 30000</span></span>
<span class="line"><span></span></span>
<span class="line"><span>            format = compatible_debezium_json</span></span>
<span class="line"><span></span></span>
<span class="line"><span>            queryConfigList = [</span></span>
<span class="line"><span>                {</span></span>
<span class="line"><span>                    tableName = &quot;merge.test.user_extra&quot;</span></span>
<span class="line"><span>                    rowKind = &quot;INSERT&quot;</span></span>
<span class="line"><span>                    query = &quot;MERGE (p:merge_user_extra {  user_id: $user_id  }) SET p.user_id = $user_id, p.full_name = $full_name, p.address = $address&quot;</span></span>
<span class="line"><span>                    queryParamPosition = {</span></span>
<span class="line"><span>                        user_id = &quot;$.after.user_id&quot;</span></span>
<span class="line"><span>                        full_name = &quot;$.after.full_name&quot;</span></span>
<span class="line"><span>                        address = &quot;$.after.address&quot;</span></span>
<span class="line"><span>                        ts_ms = &quot;$.ts_ms&quot;</span></span>
<span class="line"><span>                    }</span></span>
<span class="line"><span>                },</span></span>
<span class="line"><span>                {</span></span>
<span class="line"><span>                    tableName = &quot;merge.test.user_extra&quot;</span></span>
<span class="line"><span>                    rowKind = &quot;INSERT&quot;</span></span>
<span class="line"><span>                    query = &quot;MERGE (from:merge_user_extra { user_id: $user_id }) MERGE (to:merge_users { id: $user_id }) MERGE (from)-[:user_extra_user_id_to_users_id]-&gt;(to)&quot;</span></span>
<span class="line"><span>                    queryParamPosition = {</span></span>
<span class="line"><span>                        user_id = &quot;$.after.user_id&quot;</span></span>
<span class="line"><span>                        full_name = &quot;$.after.full_name&quot;</span></span>
<span class="line"><span>                        address = &quot;$.after.address&quot;</span></span>
<span class="line"><span>                        ts_ms = &quot;$.ts_ms&quot;</span></span>
<span class="line"><span>                    }</span></span>
<span class="line"><span>                },</span></span>
<span class="line"><span>                {</span></span>
<span class="line"><span>                    tableName = &quot;merge.test.user_extra&quot;</span></span>
<span class="line"><span>                    rowKind = &quot;DELETE&quot;</span></span>
<span class="line"><span>                    query = &quot;MATCH (p:merge_user_extra) WHERE   p.user_id = $user_id   DETACH DELETE p&quot;</span></span>
<span class="line"><span>                    queryParamPosition = {</span></span>
<span class="line"><span>                        user_id = &quot;$.before.user_id&quot;</span></span>
<span class="line"><span>                        full_name = &quot;$.before.full_name&quot;</span></span>
<span class="line"><span>                        address = &quot;$.before.address&quot;</span></span>
<span class="line"><span>                        ts_ms = &quot;$.ts_ms&quot;</span></span>
<span class="line"><span>                    }</span></span>
<span class="line"><span>                },</span></span>
<span class="line"><span>                {</span></span>
<span class="line"><span>                    tableName = &quot;merge.test.user_extra&quot;</span></span>
<span class="line"><span>                    rowKind = &quot;UPDATE_AFTER&quot;</span></span>
<span class="line"><span>                    query = &quot;MERGE (p:merge_user_extra {  user_id: $user_id  }) SET p.user_id = $user_id, p.full_name = $full_name, p.address = $address&quot;</span></span>
<span class="line"><span>                    queryParamPosition = {</span></span>
<span class="line"><span>                        user_id = &quot;$.after.user_id&quot;</span></span>
<span class="line"><span>                        full_name = &quot;$.after.full_name&quot;</span></span>
<span class="line"><span>                        address = &quot;$.after.address&quot;</span></span>
<span class="line"><span>                        ts_ms = &quot;$.ts_ms&quot;</span></span>
<span class="line"><span>                    }</span></span>
<span class="line"><span>                },</span></span>
<span class="line"><span>                {</span></span>
<span class="line"><span>                    tableName = &quot;merge.test.users&quot;</span></span>
<span class="line"><span>                    rowKind = &quot;INSERT&quot;</span></span>
<span class="line"><span>                    query = &quot;MERGE (p:merge_users {  id: $id  }) SET p.id = $id, p.username = $username, p.email = $email&quot;</span></span>
<span class="line"><span>                    queryParamPosition = {</span></span>
<span class="line"><span>                        id = &quot;$.after.id&quot;</span></span>
<span class="line"><span>                        username = &quot;$.after.username&quot;</span></span>
<span class="line"><span>                        email = &quot;$.after.email&quot;</span></span>
<span class="line"><span>                        ts_ms = &quot;$.ts_ms&quot;</span></span>
<span class="line"><span>                    }</span></span>
<span class="line"><span>                },</span></span>
<span class="line"><span>                {</span></span>
<span class="line"><span>                    tableName = &quot;merge.test.users&quot;</span></span>
<span class="line"><span>                    rowKind = &quot;DELETE&quot;</span></span>
<span class="line"><span>                    query = &quot;MATCH (p:merge_users) WHERE   p.id = $id   DETACH DELETE p&quot;</span></span>
<span class="line"><span>                    queryParamPosition = {</span></span>
<span class="line"><span>                        id = &quot;$.before.id&quot;</span></span>
<span class="line"><span>                        username = &quot;$.before.username&quot;</span></span>
<span class="line"><span>                        email = &quot;$.before.email&quot;</span></span>
<span class="line"><span>                        ts_ms = &quot;$.ts_ms&quot;</span></span>
<span class="line"><span>                    }</span></span>
<span class="line"><span>                },</span></span>
<span class="line"><span>                {</span></span>
<span class="line"><span>                    tableName = &quot;merge.test.users&quot;</span></span>
<span class="line"><span>                    rowKind = &quot;UPDATE_AFTER&quot;</span></span>
<span class="line"><span>                    query = &quot;MERGE (p:merge_users {  id: $id  }) SET p.id = $id, p.username = $username, p.email = $email&quot;</span></span>
<span class="line"><span>                    queryParamPosition = {</span></span>
<span class="line"><span>                        id = &quot;$.after.id&quot;</span></span>
<span class="line"><span>                        username = &quot;$.after.username&quot;</span></span>
<span class="line"><span>                        email = &quot;$.after.email&quot;</span></span>
<span class="line"><span>                        ts_ms = &quot;$.ts_ms&quot;</span></span>
<span class="line"><span>                    }</span></span>
<span class="line"><span>                }</span></span>
<span class="line"><span>            ]</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>主要是插入/删除/更新。</p><p>插入的时候，多了一个边的创建。</p><p>删除的时候，调整为 <code>DETACH DELETE</code> 级联删除，避免边存在，导致无法删除节点。</p><h1 id="实际测试" tabindex="-1"><a class="header-anchor" href="#实际测试"><span>实际测试</span></a></h1><h2 id="测试方式" tabindex="-1"><a class="header-anchor" href="#测试方式"><span>测试方式</span></a></h2><p>seatunnel v2.3.3 版本单元测试。</p><h2 id="启动效果" tabindex="-1"><a class="header-anchor" href="#启动效果"><span>启动效果</span></a></h2><p>默认使用 initial 模式启动，数据如下：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>╒════════════════════════════════════════════════════════════════════╕</span></span>
<span class="line"><span>│n                                                                   │</span></span>
<span class="line"><span>╞════════════════════════════════════════════════════════════════════╡</span></span>
<span class="line"><span>│(:merge_user_extra {full_name: &quot;user-1&quot;,address: &quot;藏剑山庄&quot;,user_id: 1})│</span></span>
<span class="line"><span>├────────────────────────────────────────────────────────────────────┤</span></span>
<span class="line"><span>│(:merge_users {id: 1,email: &quot;1@qq.com&quot;,username: &quot;u-1&quot;})            │</span></span>
<span class="line"><span>└────────────────────────────────────────────────────────────────────┘</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>还有1条指向的关系。</p><h2 id="插入数据效果" tabindex="-1"><a class="header-anchor" href="#插入数据效果"><span>插入数据效果</span></a></h2><h3 id="源头" tabindex="-1"><a class="header-anchor" href="#源头"><span>源头</span></a></h3><div class="language-sql line-numbers-mode" data-highlighter="shiki" data-ext="sql" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">insert into</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> users(id, username, email) </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">values</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> (</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">2</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">, </span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">&#39;u-2&#39;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">, </span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">&#39;2@qq.com&#39;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">);</span></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">insert into</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> user_extra(user_id, full_name, </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">address</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">) </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">values</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> (</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">2</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">, </span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">&#39;user-2&#39;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">, </span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">&#39;大漠&#39;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">);</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div></div></div><h3 id="目标数据" tabindex="-1"><a class="header-anchor" href="#目标数据"><span>目标数据</span></a></h3><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>╒════════════════════════════════════════════════════════════════════╕</span></span>
<span class="line"><span>│n                                                                   │</span></span>
<span class="line"><span>╞════════════════════════════════════════════════════════════════════╡</span></span>
<span class="line"><span>│(:merge_user_extra {full_name: &quot;user-1&quot;,address: &quot;藏剑山庄&quot;,user_id: 1})│</span></span>
<span class="line"><span>├────────────────────────────────────────────────────────────────────┤</span></span>
<span class="line"><span>│(:merge_users {id: 1,email: &quot;1@qq.com&quot;,username: &quot;u-1&quot;})            │</span></span>
<span class="line"><span>├────────────────────────────────────────────────────────────────────┤</span></span>
<span class="line"><span>│(:merge_users {id: 2,email: &quot;2@qq.com&quot;,username: &quot;u-2&quot;})            │</span></span>
<span class="line"><span>├────────────────────────────────────────────────────────────────────┤</span></span>
<span class="line"><span>│(:merge_user_extra {address: &quot;大漠&quot;,full_name: &quot;user-2&quot;,user_id: 2})  │</span></span>
<span class="line"><span>└────────────────────────────────────────────────────────────────────┘</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>2条边的关系是分别指向的。</p><h2 id="修改数据效果" tabindex="-1"><a class="header-anchor" href="#修改数据效果"><span>修改数据效果</span></a></h2><p>为了简单，我们分别修改一个 users，一个 user_extra</p><div class="language-sql line-numbers-mode" data-highlighter="shiki" data-ext="sql" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">update</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> users </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">set</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> username </span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">=</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> &#39;u-1-edit&#39;</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> where</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> id</span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">=</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">1</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">;</span></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">update</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> user_extra </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">set</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> full_name </span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">=</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> &#39;user-2-edit&#39;</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> where</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> user_id</span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">=</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">2</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">;</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div></div></div><p>此时目标库数据：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>╒══════════════════════════════════════════════════════════════════════╕</span></span>
<span class="line"><span>│n                                                                     │</span></span>
<span class="line"><span>╞══════════════════════════════════════════════════════════════════════╡</span></span>
<span class="line"><span>│(:merge_user_extra {full_name: &quot;user-1&quot;,address: &quot;藏剑山庄&quot;,user_id: 1})  │</span></span>
<span class="line"><span>├──────────────────────────────────────────────────────────────────────┤</span></span>
<span class="line"><span>│(:merge_users {id: 1,email: &quot;1@qq.com&quot;,username: &quot;u-1-edit&quot;})         │</span></span>
<span class="line"><span>├──────────────────────────────────────────────────────────────────────┤</span></span>
<span class="line"><span>│(:merge_users {id: 2,email: &quot;2@qq.com&quot;,username: &quot;u-2&quot;})              │</span></span>
<span class="line"><span>├──────────────────────────────────────────────────────────────────────┤</span></span>
<span class="line"><span>│(:merge_user_extra {address: &quot;大漠&quot;,full_name: &quot;user-2-edit&quot;,user_id: 2}│</span></span>
<span class="line"><span>│)                                                                     │</span></span>
<span class="line"><span>└──────────────────────────────────────────────────────────────────────┘</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>2 条边的关系依然存在。</p><h2 id="删除数据效果" tabindex="-1"><a class="header-anchor" href="#删除数据效果"><span>删除数据效果</span></a></h2><p>1）删除 1 个 users 信息</p><div class="language-sql line-numbers-mode" data-highlighter="shiki" data-ext="sql" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">delete</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> from</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> users </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">where</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> id</span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">=</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">1</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">;</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><p>数据变成：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>╒══════════════════════════════════════════════════════════════════════╕</span></span>
<span class="line"><span>│n                                                                     │</span></span>
<span class="line"><span>╞══════════════════════════════════════════════════════════════════════╡</span></span>
<span class="line"><span>│(:merge_user_extra {full_name: &quot;user-1&quot;,address: &quot;藏剑山庄&quot;,user_id: 1})  │</span></span>
<span class="line"><span>├──────────────────────────────────────────────────────────────────────┤</span></span>
<span class="line"><span>│(:merge_users {id: 2,email: &quot;2@qq.com&quot;,username: &quot;u-2&quot;})              │</span></span>
<span class="line"><span>├──────────────────────────────────────────────────────────────────────┤</span></span>
<span class="line"><span>│(:merge_user_extra {address: &quot;大漠&quot;,full_name: &quot;user-2-edit&quot;,user_id: 2}│</span></span>
<span class="line"><span>│)                                                                     │</span></span>
<span class="line"><span>└──────────────────────────────────────────────────────────────────────┘</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>且此时和 user.id=1 的边也同时被删除。</p><ol start="2"><li>删除 1 个 user_extra 信息</li></ol><div class="language-sql line-numbers-mode" data-highlighter="shiki" data-ext="sql" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">delete</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> from</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> user_extra </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">where</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> user_id</span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">=</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">2</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">;</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><p>数据变成：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>╒════════════════════════════════════════════════════════════════════╕</span></span>
<span class="line"><span>│n                                                                   │</span></span>
<span class="line"><span>╞════════════════════════════════════════════════════════════════════╡</span></span>
<span class="line"><span>│(:merge_user_extra {full_name: &quot;user-1&quot;,address: &quot;藏剑山庄&quot;,user_id: 1})│</span></span>
<span class="line"><span>├────────────────────────────────────────────────────────────────────┤</span></span>
<span class="line"><span>│(:merge_users {id: 2,email: &quot;2@qq.com&quot;,username: &quot;u-2&quot;})            │</span></span>
<span class="line"><span>└────────────────────────────────────────────────────────────────────┘</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>且此时所有的边已经被删除。</p><h1 id="有一个报错" tabindex="-1"><a class="header-anchor" href="#有一个报错"><span>有一个报错</span></a></h1><h2 id="场景" tabindex="-1"><a class="header-anchor" href="#场景"><span>场景</span></a></h2><p>如果源头的数据为 null 的时候。</p><p>我们来还原一下：</p><div class="language-sql line-numbers-mode" data-highlighter="shiki" data-ext="sql" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">insert into</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> users(id, username, email) </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">values</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> (</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">3</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">, </span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">&#39;u-3&#39;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">, </span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">&#39;3@qq.com&#39;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">);</span></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">insert into</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> user_extra(user_id, full_name) </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">values</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> (</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">3</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">, </span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">&#39;user-3&#39;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">);</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div></div></div><p>数据确认：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>mysql&gt; select * from users;</span></span>
<span class="line"><span>+----+----------+----------+</span></span>
<span class="line"><span>| id | username | email    |</span></span>
<span class="line"><span>+----+----------+----------+</span></span>
<span class="line"><span>|  2 | u-2      | 2@qq.com |</span></span>
<span class="line"><span>|  3 | u-3      | 3@qq.com |</span></span>
<span class="line"><span>+----+----------+----------+</span></span>
<span class="line"><span>2 rows in set (0.00 sec)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>mysql&gt; select * from user_extra;</span></span>
<span class="line"><span>+---------+-----------+---------+</span></span>
<span class="line"><span>| user_id | full_name | address |</span></span>
<span class="line"><span>+---------+-----------+---------+</span></span>
<span class="line"><span>|       3 | user-3    | NULL    |</span></span>
<span class="line"><span>+---------+-----------+---------+</span></span>
<span class="line"><span>1 row in set (0.00 sec)</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>这里我们故意让 address 的值为 null。</p><h2 id="启动测试" tabindex="-1"><a class="header-anchor" href="#启动测试"><span>启动测试</span></a></h2><p>保持配置不变，直接本地启动测试。</p><p>发现没问题，但是如果是依赖的时候，就会存在问题。</p><h1 id="模拟-ref-字段为-null-的情况" tabindex="-1"><a class="header-anchor" href="#模拟-ref-字段为-null-的情况"><span>模拟 ref 字段为 null 的情况</span></a></h1><h2 id="源头库-mysql" tabindex="-1"><a class="header-anchor" href="#源头库-mysql"><span>源头库 mysql</span></a></h2><div class="language-sql line-numbers-mode" data-highlighter="shiki" data-ext="sql" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">use</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> test;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">CREATE</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> TABLE</span><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;"> role</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">(</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    id       </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">INT</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> PRIMARY KEY</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">,</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    rolename </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">VARCHAR</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">(</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">255</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">) </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">NOT NULL</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">);</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">CREATE</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> TABLE</span><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;"> role_extra</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">(</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    id       </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">INT</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> PRIMARY KEY</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">,</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    role_id  </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">INT</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">,</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    remark </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">VARCHAR</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">(</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">255</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">),</span></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">    FOREIGN KEY</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> (role_id) </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">REFERENCES</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> role</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> (id) </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">ON DELETE CASCADE</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">);</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">insert into</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> role</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">(id, rolename) </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">values</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> (</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">1</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">, </span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">&#39;r-1&#39;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">);</span></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">insert into</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> role_extra(id, role_id, remark) </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">values</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> (</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">1</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">, </span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">1</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">, </span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">&#39;r-1-remark&#39;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">);</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">insert into</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> role</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">(id, rolename) </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">values</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> (</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">2</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">, </span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">&#39;r-2&#39;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">);</span></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">insert into</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> role_extra(id, remark) </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">values</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> (</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">2</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">, </span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">&#39;r-2-remark&#39;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">);</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>数据确认：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>mysql&gt; select * from role;</span></span>
<span class="line"><span>+----+----------+</span></span>
<span class="line"><span>| id | rolename |</span></span>
<span class="line"><span>+----+----------+</span></span>
<span class="line"><span>|  1 | r-1      |</span></span>
<span class="line"><span>|  2 | r-2      |</span></span>
<span class="line"><span>+----+----------+</span></span>
<span class="line"><span>2 rows in set (0.00 sec)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>mysql&gt; select * from role_extra;</span></span>
<span class="line"><span>+----+---------+------------+</span></span>
<span class="line"><span>| id | role_id | remark     |</span></span>
<span class="line"><span>+----+---------+------------+</span></span>
<span class="line"><span>|  1 |       1 | r-1-remark |</span></span>
<span class="line"><span>|  2 |    NULL | r-2-remark |</span></span>
<span class="line"><span>+----+---------+------------+</span></span>
<span class="line"><span>2 rows in set (0.00 sec)</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="目标库-neo4j-添加唯一约束" tabindex="-1"><a class="header-anchor" href="#目标库-neo4j-添加唯一约束"><span>目标库 neo4j 添加唯一约束</span></a></h2><p>v4.x</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>CREATE CONSTRAINT ON (p:merge_role) ASSERT p.id IS UNIQUE; </span></span>
<span class="line"><span>CREATE CONSTRAINT ON (p:merge_role_extra) ASSERT p.id IS UNIQUE;</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div></div></div><p>v5.12.0</p><p>上面的语句报错；</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>Invalid constraint syntax, ON and ASSERT should not be used. Replace ON with FOR and ASSERT with REQUIRE. (line 1, column 1 (offset: 0))</span></span>
<span class="line"><span>&quot;CREATE CONSTRAINT ON (p:merge_role) ASSERT p.id IS UNIQUE;&quot;</span></span>
<span class="line"><span> ^</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>应该调整为；</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>CREATE CONSTRAINT FOR (p:merge_role) REQUIRE p.id IS UNIQUE;</span></span>
<span class="line"><span>CREATE CONSTRAINT FOR (p:merge_role_extra) REQUIRE p.id IS UNIQUE;</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="对应的-neo4j-生成脚本" tabindex="-1"><a class="header-anchor" href="#对应的-neo4j-生成脚本"><span>对应的 neo4j 生成脚本</span></a></h2><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span># Defining the runtime environment</span></span>
<span class="line"><span>env {</span></span>
<span class="line"><span>  # You can set flink configuration here</span></span>
<span class="line"><span>  parallelism = 1</span></span>
<span class="line"><span>  job.mode = &quot;STREAMING&quot;</span></span>
<span class="line"><span>  job.name = &quot;allInOne-CDC-JSON-STREAMING&quot;</span></span>
<span class="line"><span>  checkpoint.interval = 10000</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>source{</span></span>
<span class="line"><span>    MySQL-CDC {</span></span>
<span class="line"><span>        base-url = &quot;jdbc:mysql://127.0.0.1:3306/test?useSSL=false&amp;serverTimezone=Asia/Shanghai&quot;</span></span>
<span class="line"><span>        driver = &quot;com.mysql.jdbc.Driver&quot;</span></span>
<span class="line"><span>        username = &quot;admin&quot;</span></span>
<span class="line"><span>        password = &quot;123456&quot;</span></span>
<span class="line"><span>        table-names = [&quot;test.role&quot;, &quot;test.role_extra&quot;]</span></span>
<span class="line"><span></span></span>
<span class="line"><span>        startup.mode = &quot;initial&quot;</span></span>
<span class="line"><span>        format = compatible_debezium_json</span></span>
<span class="line"><span>        debezium = {</span></span>
<span class="line"><span>           # include schema into kafka message</span></span>
<span class="line"><span>           key.converter.schemas.enable = false</span></span>
<span class="line"><span>           value.converter.schemas.enable = false</span></span>
<span class="line"><span>           # include dd1</span></span>
<span class="line"><span>           include.schema.changes = false</span></span>
<span class="line"><span>           # topic.prefix</span></span>
<span class="line"><span>           database.server.name = &quot;merge&quot;</span></span>
<span class="line"><span>        }</span></span>
<span class="line"><span>        result_table_name=&quot;allInOne-CDC-JSON-result&quot;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span></span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>transform {</span></span>
<span class="line"><span>    # If you would like to get more information about how to configure seatunnel and see full list of transform plugins,</span></span>
<span class="line"><span>    # please go to https://seatunnel.apache.org/docs/transform-v2/sql</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>sink {</span></span>
<span class="line"><span>    MysqlToNeo4j {</span></span>
<span class="line"><span>            source_table_name = &quot;allInOne-CDC-JSON-result&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>            uri = &quot;bolt://localhost:7687&quot;</span></span>
<span class="line"><span>            username = &quot;neo4j&quot;</span></span>
<span class="line"><span>            password = &quot;12345678&quot;</span></span>
<span class="line"><span>            database = &quot;neo4j&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>            max_transaction_retry_time = 30000</span></span>
<span class="line"><span>            max_connection_timeout = 30000</span></span>
<span class="line"><span></span></span>
<span class="line"><span>            format = compatible_debezium_json</span></span>
<span class="line"><span></span></span>
<span class="line"><span>            queryConfigList = [</span></span>
<span class="line"><span>                {</span></span>
<span class="line"><span>                    tableName = &quot;merge.test.role&quot;</span></span>
<span class="line"><span>                    rowKind = &quot;INSERT&quot;</span></span>
<span class="line"><span>                    query = &quot;MERGE (p:merge_role {  id: $id  }) SET p.id = $id, p.rolename = $rolename&quot;</span></span>
<span class="line"><span>                    queryParamPosition = {</span></span>
<span class="line"><span>                        id = &quot;$.after.id&quot;</span></span>
<span class="line"><span>                        rolename = &quot;$.after.rolename&quot;</span></span>
<span class="line"><span>                        ts_ms = &quot;$.ts_ms&quot;</span></span>
<span class="line"><span>                    }</span></span>
<span class="line"><span>                },</span></span>
<span class="line"><span>                {</span></span>
<span class="line"><span>                    tableName = &quot;merge.test.role&quot;</span></span>
<span class="line"><span>                    rowKind = &quot;DELETE&quot;</span></span>
<span class="line"><span>                    query = &quot;MATCH (p:merge_role) WHERE   p.id = $id   DETACH DELETE p&quot;</span></span>
<span class="line"><span>                    queryParamPosition = {</span></span>
<span class="line"><span>                        id = &quot;$.before.id&quot;</span></span>
<span class="line"><span>                        rolename = &quot;$.before.rolename&quot;</span></span>
<span class="line"><span>                        ts_ms = &quot;$.ts_ms&quot;</span></span>
<span class="line"><span>                    }</span></span>
<span class="line"><span>                },</span></span>
<span class="line"><span>                {</span></span>
<span class="line"><span>                    tableName = &quot;merge.test.role&quot;</span></span>
<span class="line"><span>                    rowKind = &quot;UPDATE_AFTER&quot;</span></span>
<span class="line"><span>                    query = &quot;MERGE (p:merge_role {  id: $id  }) SET p.id = $id, p.rolename = $rolename&quot;</span></span>
<span class="line"><span>                    queryParamPosition = {</span></span>
<span class="line"><span>                        id = &quot;$.after.id&quot;</span></span>
<span class="line"><span>                        rolename = &quot;$.after.rolename&quot;</span></span>
<span class="line"><span>                        ts_ms = &quot;$.ts_ms&quot;</span></span>
<span class="line"><span>                    }</span></span>
<span class="line"><span>                },</span></span>
<span class="line"><span>                {</span></span>
<span class="line"><span>                    tableName = &quot;merge.test.role_extra&quot;</span></span>
<span class="line"><span>                    rowKind = &quot;INSERT&quot;</span></span>
<span class="line"><span>                    query = &quot;MERGE (p:merge_role_extra {  id: $id  }) SET p.id = $id, p.role_id = $role_id, p.remark = $remark&quot;</span></span>
<span class="line"><span>                    queryParamPosition = {</span></span>
<span class="line"><span>                        id = &quot;$.after.id&quot;</span></span>
<span class="line"><span>                        role_id = &quot;$.after.role_id&quot;</span></span>
<span class="line"><span>                        remark = &quot;$.after.remark&quot;</span></span>
<span class="line"><span>                        ts_ms = &quot;$.ts_ms&quot;</span></span>
<span class="line"><span>                    }</span></span>
<span class="line"><span>                },</span></span>
<span class="line"><span>                {</span></span>
<span class="line"><span>                    tableName = &quot;merge.test.role_extra&quot;</span></span>
<span class="line"><span>                    rowKind = &quot;INSERT&quot;</span></span>
<span class="line"><span>                    query = &quot;MERGE (from:merge_role_extra { role_id: $role_id }) MERGE (to:merge_role { id: $role_id }) MERGE (from)-[:role_extra_role_id_to_role_id]-&gt;(to)&quot;</span></span>
<span class="line"><span>                    queryParamPosition = {</span></span>
<span class="line"><span>                        id = &quot;$.after.id&quot;</span></span>
<span class="line"><span>                        role_id = &quot;$.after.role_id&quot;</span></span>
<span class="line"><span>                        remark = &quot;$.after.remark&quot;</span></span>
<span class="line"><span>                        ts_ms = &quot;$.ts_ms&quot;</span></span>
<span class="line"><span>                    }</span></span>
<span class="line"><span>                },</span></span>
<span class="line"><span>                {</span></span>
<span class="line"><span>                    tableName = &quot;merge.test.role_extra&quot;</span></span>
<span class="line"><span>                    rowKind = &quot;DELETE&quot;</span></span>
<span class="line"><span>                    query = &quot;MATCH (p:merge_role_extra) WHERE   p.id = $id   DETACH DELETE p&quot;</span></span>
<span class="line"><span>                    queryParamPosition = {</span></span>
<span class="line"><span>                        id = &quot;$.before.id&quot;</span></span>
<span class="line"><span>                        role_id = &quot;$.before.role_id&quot;</span></span>
<span class="line"><span>                        remark = &quot;$.before.remark&quot;</span></span>
<span class="line"><span>                        ts_ms = &quot;$.ts_ms&quot;</span></span>
<span class="line"><span>                    }</span></span>
<span class="line"><span>                },</span></span>
<span class="line"><span>                {</span></span>
<span class="line"><span>                    tableName = &quot;merge.test.role_extra&quot;</span></span>
<span class="line"><span>                    rowKind = &quot;UPDATE_AFTER&quot;</span></span>
<span class="line"><span>                    query = &quot;MERGE (p:merge_role_extra {  id: $id  }) SET p.id = $id, p.role_id = $role_id, p.remark = $remark&quot;</span></span>
<span class="line"><span>                    queryParamPosition = {</span></span>
<span class="line"><span>                        id = &quot;$.after.id&quot;</span></span>
<span class="line"><span>                        role_id = &quot;$.after.role_id&quot;</span></span>
<span class="line"><span>                        remark = &quot;$.after.remark&quot;</span></span>
<span class="line"><span>                        ts_ms = &quot;$.ts_ms&quot;</span></span>
<span class="line"><span>                    }</span></span>
<span class="line"><span>                }</span></span>
<span class="line"><span>            ]</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="启动测试-1" tabindex="-1"><a class="header-anchor" href="#启动测试-1"><span>启动测试</span></a></h2><p>此时接收到的 element 数据</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>SeaTunnelRow{tableId=, kind=+I, fields=[merge.test.role_extra, {&quot;id&quot;:2}, {&quot;before&quot;:null,&quot;after&quot;:{&quot;id&quot;:2,&quot;role_id&quot;:null,&quot;remark&quot;:&quot;r-2-remark&quot;},&quot;source&quot;:{&quot;version&quot;:&quot;1.6.4.Final&quot;,&quot;connector&quot;:&quot;mysql&quot;,&quot;name&quot;:&quot;merge&quot;,&quot;ts_ms&quot;:0,&quot;snapshot&quot;:&quot;false&quot;,&quot;db&quot;:&quot;test&quot;,&quot;sequence&quot;:null,&quot;table&quot;:&quot;role_extra&quot;,&quot;server_id&quot;:0,&quot;gtid&quot;:null,&quot;file&quot;:&quot;&quot;,&quot;pos&quot;:0,&quot;row&quot;:0,&quot;thread&quot;:null,&quot;query&quot;:null},&quot;op&quot;:&quot;r&quot;,&quot;ts_ms&quot;:1708411378201,&quot;transaction&quot;:null}]}</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><p>对应报错：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>org.neo4j.driver.exceptions.ClientException: Cannot merge the following node because of null property value for &#39;role_id&#39;: (:merge_role_extra {role_id: null})</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><h2 id="如何解决" tabindex="-1"><a class="header-anchor" href="#如何解决"><span>如何解决</span></a></h2><p>我们针对 releation 关系的创建，添加对应的额外信息。指定是关系，并且指出核心的字段。</p><p>然后 mysql to neo4j 处理时，判断对应的列是否存在，如果值为空，则跳过处理。</p><p>同时这个脚本，针对 update 做了对应的修正，更新对应的边关系。</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span># Defining the runtime environment</span></span>
<span class="line"><span>env {</span></span>
<span class="line"><span>  # You can set flink configuration here</span></span>
<span class="line"><span>  parallelism = 1</span></span>
<span class="line"><span>  job.mode = &quot;STREAMING&quot;</span></span>
<span class="line"><span>  job.name = &quot;allInOne-CDC-JSON-STREAMING&quot;</span></span>
<span class="line"><span>  checkpoint.interval = 10000</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>source{</span></span>
<span class="line"><span>    MySQL-CDC {</span></span>
<span class="line"><span>        base-url = &quot;jdbc:mysql://127.0.0.1:3306/test?useSSL=false&amp;serverTimezone=Asia/Shanghai&quot;</span></span>
<span class="line"><span>        driver = &quot;com.mysql.jdbc.Driver&quot;</span></span>
<span class="line"><span>        username = &quot;admin&quot;</span></span>
<span class="line"><span>        password = &quot;123456&quot;</span></span>
<span class="line"><span>        table-names = [&quot;test.role&quot;, &quot;test.role_extra&quot;]</span></span>
<span class="line"><span></span></span>
<span class="line"><span>        startup.mode = &quot;initial&quot;</span></span>
<span class="line"><span>        format = compatible_debezium_json</span></span>
<span class="line"><span>        debezium = {</span></span>
<span class="line"><span>           # include schema into kafka message</span></span>
<span class="line"><span>           key.converter.schemas.enable = false</span></span>
<span class="line"><span>           value.converter.schemas.enable = false</span></span>
<span class="line"><span>           # include dd1</span></span>
<span class="line"><span>           include.schema.changes = false</span></span>
<span class="line"><span>           # topic.prefix</span></span>
<span class="line"><span>           database.server.name = &quot;merge&quot;</span></span>
<span class="line"><span>        }</span></span>
<span class="line"><span>        result_table_name=&quot;allInOne-CDC-JSON-result&quot;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span></span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>transform {</span></span>
<span class="line"><span>    # If you would like to get more information about how to configure seatunnel and see full list of transform plugins,</span></span>
<span class="line"><span>    # please go to https://seatunnel.apache.org/docs/transform-v2/sql</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>sink {</span></span>
<span class="line"><span>    MysqlToNeo4j {</span></span>
<span class="line"><span>            source_table_name = &quot;allInOne-CDC-JSON-result&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>            uri = &quot;bolt://localhost:7687&quot;</span></span>
<span class="line"><span>            username = &quot;neo4j&quot;</span></span>
<span class="line"><span>            password = &quot;12345678&quot;</span></span>
<span class="line"><span>            database = &quot;neo4j&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>            max_transaction_retry_time = 30000</span></span>
<span class="line"><span>            max_connection_timeout = 30000</span></span>
<span class="line"><span></span></span>
<span class="line"><span>            format = compatible_debezium_json</span></span>
<span class="line"><span></span></span>
<span class="line"><span>            queryConfigList = [</span></span>
<span class="line"><span>                {</span></span>
<span class="line"><span>                    tableName = &quot;merge.test.role&quot;</span></span>
<span class="line"><span>                    rowKind = &quot;INSERT&quot;</span></span>
<span class="line"><span>                    query = &quot;MERGE (p:merge_role {  id: $id  }) SET p.id = $id, p.rolename = $rolename&quot;</span></span>
<span class="line"><span>                    queryParamPosition = {</span></span>
<span class="line"><span>                        id = &quot;$.after.id&quot;</span></span>
<span class="line"><span>                        rolename = &quot;$.after.rolename&quot;</span></span>
<span class="line"><span>                        ts_ms = &quot;$.ts_ms&quot;</span></span>
<span class="line"><span>                    }</span></span>
<span class="line"><span>                },</span></span>
<span class="line"><span>                {</span></span>
<span class="line"><span>                    tableName = &quot;merge.test.role&quot;</span></span>
<span class="line"><span>                    rowKind = &quot;DELETE&quot;</span></span>
<span class="line"><span>                    query = &quot;MATCH (p:merge_role) WHERE   p.id = $id   DETACH DELETE p&quot;</span></span>
<span class="line"><span>                    queryParamPosition = {</span></span>
<span class="line"><span>                        id = &quot;$.before.id&quot;</span></span>
<span class="line"><span>                        rolename = &quot;$.before.rolename&quot;</span></span>
<span class="line"><span>                        ts_ms = &quot;$.ts_ms&quot;</span></span>
<span class="line"><span>                    }</span></span>
<span class="line"><span>                },</span></span>
<span class="line"><span>                {</span></span>
<span class="line"><span>                    tableName = &quot;merge.test.role&quot;</span></span>
<span class="line"><span>                    rowKind = &quot;UPDATE_AFTER&quot;</span></span>
<span class="line"><span>                    query = &quot;MERGE (p:merge_role {  id: $id  }) SET p.id = $id, p.rolename = $rolename&quot;</span></span>
<span class="line"><span>                    queryParamPosition = {</span></span>
<span class="line"><span>                        id = &quot;$.after.id&quot;</span></span>
<span class="line"><span>                        rolename = &quot;$.after.rolename&quot;</span></span>
<span class="line"><span>                        ts_ms = &quot;$.ts_ms&quot;</span></span>
<span class="line"><span>                    }</span></span>
<span class="line"><span>                },</span></span>
<span class="line"><span>                {</span></span>
<span class="line"><span>                    tableName = &quot;merge.test.role_extra&quot;</span></span>
<span class="line"><span>                    rowKind = &quot;INSERT&quot;</span></span>
<span class="line"><span>                    query = &quot;MERGE (p:merge_role_extra {  id: $id  }) SET p.id = $id, p.role_id = $role_id, p.remark = $remark&quot;</span></span>
<span class="line"><span>                    queryParamPosition = {</span></span>
<span class="line"><span>                        id = &quot;$.after.id&quot;</span></span>
<span class="line"><span>                        role_id = &quot;$.after.role_id&quot;</span></span>
<span class="line"><span>                        remark = &quot;$.after.remark&quot;</span></span>
<span class="line"><span>                        ts_ms = &quot;$.ts_ms&quot;</span></span>
<span class="line"><span>                    }</span></span>
<span class="line"><span>                },</span></span>
<span class="line"><span>                {</span></span>
<span class="line"><span>                    tableName = &quot;merge.test.role_extra&quot;</span></span>
<span class="line"><span>                    rowKind = &quot;INSERT&quot;</span></span>
<span class="line"><span>                    query = &quot;MERGE (from:merge_role_extra { role_id: $role_id }) MERGE (to:merge_role { id: $role_id }) MERGE (from)-[:role_extra_role_id_to_role_id]-&gt;(to)&quot;</span></span>
<span class="line"><span>                    queryType = &quot;relation&quot;</span></span>
<span class="line"><span>                    queryTypeExtra = &quot;role_id&quot;</span></span>
<span class="line"><span>                    queryParamPosition = {</span></span>
<span class="line"><span>                        id = &quot;$.after.id&quot;</span></span>
<span class="line"><span>                        role_id = &quot;$.after.role_id&quot;</span></span>
<span class="line"><span>                        remark = &quot;$.after.remark&quot;</span></span>
<span class="line"><span>                        ts_ms = &quot;$.ts_ms&quot;</span></span>
<span class="line"><span>                    }</span></span>
<span class="line"><span>                },</span></span>
<span class="line"><span>                {</span></span>
<span class="line"><span>                    tableName = &quot;merge.test.role_extra&quot;</span></span>
<span class="line"><span>                    rowKind = &quot;DELETE&quot;</span></span>
<span class="line"><span>                    query = &quot;MATCH (p:merge_role_extra) WHERE   p.id = $id   DETACH DELETE p&quot;</span></span>
<span class="line"><span>                    queryParamPosition = {</span></span>
<span class="line"><span>                        id = &quot;$.before.id&quot;</span></span>
<span class="line"><span>                        role_id = &quot;$.before.role_id&quot;</span></span>
<span class="line"><span>                        remark = &quot;$.before.remark&quot;</span></span>
<span class="line"><span>                        ts_ms = &quot;$.ts_ms&quot;</span></span>
<span class="line"><span>                    }</span></span>
<span class="line"><span>                },</span></span>
<span class="line"><span>                {</span></span>
<span class="line"><span>                    tableName = &quot;merge.test.role_extra&quot;</span></span>
<span class="line"><span>                    rowKind = &quot;UPDATE_AFTER&quot;</span></span>
<span class="line"><span>                    query = &quot;MATCH (from:merge_role_extra { role_id: $role_id } )-[r:role_extra_role_id_to_role_id]-&gt;(to:merge_role { id: $role_id } ) DELETE r&quot;</span></span>
<span class="line"><span>                    queryType = &quot;relation&quot;</span></span>
<span class="line"><span>                    queryTypeExtra = &quot;role_id&quot;</span></span>
<span class="line"><span>                    queryParamPosition = {</span></span>
<span class="line"><span>                        id = &quot;$.before.id&quot;</span></span>
<span class="line"><span>                        role_id = &quot;$.before.role_id&quot;</span></span>
<span class="line"><span>                        remark = &quot;$.before.remark&quot;</span></span>
<span class="line"><span>                        ts_ms = &quot;$.ts_ms&quot;</span></span>
<span class="line"><span>                    }</span></span>
<span class="line"><span>                },</span></span>
<span class="line"><span>                {</span></span>
<span class="line"><span>                    tableName = &quot;merge.test.role_extra&quot;</span></span>
<span class="line"><span>                    rowKind = &quot;UPDATE_AFTER&quot;</span></span>
<span class="line"><span>                    query = &quot;MERGE (p:merge_role_extra {  id: $id  }) SET p.id = $id, p.role_id = $role_id, p.remark = $remark&quot;</span></span>
<span class="line"><span>                    queryParamPosition = {</span></span>
<span class="line"><span>                        id = &quot;$.after.id&quot;</span></span>
<span class="line"><span>                        role_id = &quot;$.after.role_id&quot;</span></span>
<span class="line"><span>                        remark = &quot;$.after.remark&quot;</span></span>
<span class="line"><span>                        ts_ms = &quot;$.ts_ms&quot;</span></span>
<span class="line"><span>                    }</span></span>
<span class="line"><span>                },</span></span>
<span class="line"><span>                {</span></span>
<span class="line"><span>                    tableName = &quot;merge.test.role_extra&quot;</span></span>
<span class="line"><span>                    rowKind = &quot;UPDATE_AFTER&quot;</span></span>
<span class="line"><span>                    query = &quot;MERGE (from:merge_role_extra { role_id: $role_id }) MERGE (to:merge_role { id: $role_id }) MERGE (from)-[:role_extra_role_id_to_role_id]-&gt;(to)&quot;</span></span>
<span class="line"><span>                    queryType = &quot;relation&quot;</span></span>
<span class="line"><span>                    queryTypeExtra = &quot;role_id&quot;</span></span>
<span class="line"><span>                    queryParamPosition = {</span></span>
<span class="line"><span>                        id = &quot;$.after.id&quot;</span></span>
<span class="line"><span>                        role_id = &quot;$.after.role_id&quot;</span></span>
<span class="line"><span>                        remark = &quot;$.after.remark&quot;</span></span>
<span class="line"><span>                        ts_ms = &quot;$.ts_ms&quot;</span></span>
<span class="line"><span>                    }</span></span>
<span class="line"><span>                }</span></span>
<span class="line"><span>            ]</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h3 id="注意点" tabindex="-1"><a class="header-anchor" href="#注意点"><span>注意点</span></a></h3><p>插入：先插入节点，再插入关系。</p><p>更新：先删除关系，再更新节点，再插入关系。</p><h2 id="重新执行" tabindex="-1"><a class="header-anchor" href="#重新执行"><span>重新执行</span></a></h2><p>启动的效果</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>╒═══════════════════════════════════════════════════════════╕</span></span>
<span class="line"><span>│n                                                          │</span></span>
<span class="line"><span>╞═══════════════════════════════════════════════════════════╡</span></span>
<span class="line"><span>│(:merge_role {rolename: &quot;r-1&quot;,id: 1})                      │</span></span>
<span class="line"><span>├───────────────────────────────────────────────────────────┤</span></span>
<span class="line"><span>│(:merge_role {rolename: &quot;r-2&quot;,id: 2})                      │</span></span>
<span class="line"><span>├───────────────────────────────────────────────────────────┤</span></span>
<span class="line"><span>│(:merge_role_extra {role_id: 1,remark: &quot;r-1-remark&quot;,id: 1})│</span></span>
<span class="line"><span>├───────────────────────────────────────────────────────────┤</span></span>
<span class="line"><span>│(:merge_role_extra {remark: &quot;r-2-remark&quot;,id: 2})           │</span></span>
<span class="line"><span>└───────────────────────────────────────────────────────────┘</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>此时，只有 r1==&gt;r1-extra</p><h3 id="更新效果" tabindex="-1"><a class="header-anchor" href="#更新效果"><span>更新效果</span></a></h3><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>mysql&gt; select * from role;</span></span>
<span class="line"><span>+----+----------+</span></span>
<span class="line"><span>| id | rolename |</span></span>
<span class="line"><span>+----+----------+</span></span>
<span class="line"><span>|  1 | r-1      |</span></span>
<span class="line"><span>|  2 | r-2      |</span></span>
<span class="line"><span>+----+----------+</span></span>
<span class="line"><span>2 rows in set (0.00 sec)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>mysql&gt; select * from role_extra;</span></span>
<span class="line"><span>+----+---------+------------+</span></span>
<span class="line"><span>| id | role_id | remark     |</span></span>
<span class="line"><span>+----+---------+------------+</span></span>
<span class="line"><span>|  1 |       1 | r-1-remark |</span></span>
<span class="line"><span>|  2 |    NULL | r-2-remark |</span></span>
<span class="line"><span>+----+---------+------------+</span></span>
<span class="line"><span>2 rows in set (0.00 sec)</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>我们来更新一下数据：</p><p>1）设置为 有</p><div class="language-sql line-numbers-mode" data-highlighter="shiki" data-ext="sql" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">update</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> role_extra </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">set</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> role_id</span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">=</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">2</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> where</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> id</span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">=</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">2</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">;</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><p>此时 r1=&gt;r1-extra; r2=&gt;r2-extra</p><p>2）设置为 无</p><div class="language-sql line-numbers-mode" data-highlighter="shiki" data-ext="sql" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">update</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> role_extra </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">set</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> role_id</span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">=</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">NULL</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> where</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> id</span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">=</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">1</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">;</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><p>此时只剩下 r2=&gt;r2-extra</p><ol start="3"><li>设置为有</li></ol><div class="language-sql line-numbers-mode" data-highlighter="shiki" data-ext="sql" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">update</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> role_extra </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">set</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> role_id</span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">=</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">1</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> where</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> id</span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">=</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">1</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">;</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><p>PS: 这里还是要注意，给表加上唯一约束，不然数据可能会重复。</p><h3 id="删除效果" tabindex="-1"><a class="header-anchor" href="#删除效果"><span>删除效果</span></a></h3><ul><li>删除 role</li></ul><div class="language-sql line-numbers-mode" data-highlighter="shiki" data-ext="sql" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">delete</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> from</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> role</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> where</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> id</span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">=</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">1</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">;</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><p>数据：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>╒═══════════════════════════════════════════════════════════╕</span></span>
<span class="line"><span>│n                                                          │</span></span>
<span class="line"><span>╞═══════════════════════════════════════════════════════════╡</span></span>
<span class="line"><span>│(:merge_role_extra {role_id: 1,remark: &quot;r-1-remark&quot;,id: 1})│</span></span>
<span class="line"><span>├───────────────────────────────────────────────────────────┤</span></span>
<span class="line"><span>│(:merge_role {rolename: &quot;r-2&quot;,id: 2})                      │</span></span>
<span class="line"><span>├───────────────────────────────────────────────────────────┤</span></span>
<span class="line"><span>│(:merge_role_extra {role_id: 2,remark: &quot;r-2-remark&quot;,id: 2})│</span></span>
<span class="line"><span>└───────────────────────────────────────────────────────────┘</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>关系只剩下 r2=&gt;r2-extra</p><ul><li>删除 role_extra</li></ul><div class="language-sql line-numbers-mode" data-highlighter="shiki" data-ext="sql" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">delete</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> from</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> role_extra </span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">where</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> id</span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">=</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">2</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">;</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><p>数据只剩下：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>╒═══════════════════════════════════════════════════════════╕</span></span>
<span class="line"><span>│n                                                          │</span></span>
<span class="line"><span>╞═══════════════════════════════════════════════════════════╡</span></span>
<span class="line"><span>│(:merge_role_extra {role_id: 1,remark: &quot;r-1-remark&quot;,id: 1})│</span></span>
<span class="line"><span>├───────────────────────────────────────────────────────────┤</span></span>
<span class="line"><span>│(:merge_role {rolename: &quot;r-2&quot;,id: 2})                      │</span></span>
<span class="line"><span>└───────────────────────────────────────────────────────────┘</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>关系不再有。</p><h1 id="小结" tabindex="-1"><a class="header-anchor" href="#小结"><span>小结</span></a></h1><p>整体设计还是需要注意一下，比如删除的级联设计。</p><p>这里的更新时顺序比较麻烦，一定要慎重考虑。</p>`,126)]))}const c=n(l,[["render",p]]),u=JSON.parse('{"path":"/posts/ETL/2024-01-05-etl-data-sync-25-apache-SeaTunnel-inaction-04-cdc-json-to-neo4j-define-fk.html","title":"ETL-25-apache SeaTunnel 实战 mysql CDC json 到 neo4j 自定义插件，包含外键","lang":"zh-CN","frontmatter":{"title":"ETL-25-apache SeaTunnel 实战 mysql CDC json 到 neo4j 自定义插件，包含外键","date":"2024-01-05T00:00:00.000Z","categories":["ETL"],"tags":["etl","sh"],"published":true,"description":"拓展阅读 ETL-10-apache SeaTunnel Connector v2 source mysql cdc mysql binlog 说明 mysql cdc json 格式，发送到 neo4j 持久化。 同时支持外键。 准备 mysql binlog windows10 环境的开启和解析笔记 database mysql install o...","head":[["meta",{"property":"og:url","content":"https://houbb.github.io/blog-dba/posts/ETL/2024-01-05-etl-data-sync-25-apache-SeaTunnel-inaction-04-cdc-json-to-neo4j-define-fk.html"}],["meta",{"property":"og:site_name","content":"老马啸西风"}],["meta",{"property":"og:title","content":"ETL-25-apache SeaTunnel 实战 mysql CDC json 到 neo4j 自定义插件，包含外键"}],["meta",{"property":"og:description","content":"拓展阅读 ETL-10-apache SeaTunnel Connector v2 source mysql cdc mysql binlog 说明 mysql cdc json 格式，发送到 neo4j 持久化。 同时支持外键。 准备 mysql binlog windows10 环境的开启和解析笔记 database mysql install o..."}],["meta",{"property":"og:type","content":"article"}],["meta",{"property":"og:locale","content":"zh-CN"}],["meta",{"property":"og:updated_time","content":"2025-08-22T03:54:17.000Z"}],["meta",{"property":"article:tag","content":"etl"}],["meta",{"property":"article:tag","content":"sh"}],["meta",{"property":"article:published_time","content":"2024-01-05T00:00:00.000Z"}],["meta",{"property":"article:modified_time","content":"2025-08-22T03:54:17.000Z"}],["script",{"type":"application/ld+json"},"{\\"@context\\":\\"https://schema.org\\",\\"@type\\":\\"Article\\",\\"headline\\":\\"ETL-25-apache SeaTunnel 实战 mysql CDC json 到 neo4j 自定义插件，包含外键\\",\\"image\\":[\\"\\"],\\"datePublished\\":\\"2024-01-05T00:00:00.000Z\\",\\"dateModified\\":\\"2025-08-22T03:54:17.000Z\\",\\"author\\":[{\\"@type\\":\\"Person\\",\\"name\\":\\"老马啸西风\\",\\"url\\":\\"https://houbb.github.io\\"}]}"]]},"git":{"createdTime":1755834857000,"updatedTime":1755834857000,"contributors":[{"name":"binbin.hou","username":"","email":"binbin.hou@huifu.com","commits":1}]},"readingTime":{"minutes":8.7,"words":2609},"filePathRelative":"posts/ETL/2024-01-05-etl-data-sync-25-apache-SeaTunnel-inaction-04-cdc-json-to-neo4j-define-fk.md","localizedDate":"2024年1月5日","excerpt":"\\n<p><a href=\\"https://houbb.github.io/2024/01/05/etl-data-sync-10-apache-SeaTunnel-connector-v2-source-mysql-cdc\\" target=\\"_blank\\" rel=\\"noopener noreferrer\\">ETL-10-apache SeaTunnel Connector v2 source mysql cdc</a></p>\\n<p><a href=\\"https://houbb.github.io/2021/08/29/mysql-binlog\\" target=\\"_blank\\" rel=\\"noopener noreferrer\\">mysql binlog</a></p>","autoDesc":true}');export{c as comp,u as data};
