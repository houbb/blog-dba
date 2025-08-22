import{_ as n}from"./plugin-vue_export-helper-DlAUqK2U.js";import{c as a,a as i,o as e}from"./app-CV_XYzD-.js";const l={};function p(d,s){return e(),a("div",null,s[0]||(s[0]=[i(`<h1 id="一-配置jdk" tabindex="-1"><a class="header-anchor" href="#一-配置jdk"><span>一.配置jdk</span></a></h1><p>neo4j 4.x版本依赖jdk11，需要安装jdk11才能正常启动（安装高版本或低版本jdk都不行）</p><p>1）执行 <code>uname -a</code> 看下系统架构</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>$ uname -a</span></span>
<span class="line"><span>Linux d 5.15.133.1-microsoft-standard-WSL2 #1 SMP Thu Oct 5 21:02:42 UTC 2023 x86_64 x86_64 x86_64 GNU/Linux</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div></div></div><p>2）根据系统架构下载对应安装包</p><p><a href="https://www.oracle.com/java/technologies/javase/jdk11-archive-downloads.html" target="_blank" rel="noopener noreferrer">https://www.oracle.com/java/technologies/javase/jdk11-archive-downloads.html</a></p><p>系统架构是ARM 64就下载ARM 64的，x86_64就下载x64的</p><p>rpm是执行rpm安装，Compressed的是解压</p><h2 id="sdkman" tabindex="-1"><a class="header-anchor" href="#sdkman"><span>sdkman</span></a></h2><p>这里是通过 sdkman 管理 jdk 版本，切换到 jdk11</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>$ java -version</span></span>
<span class="line"><span>openjdk version &quot;11.0.12&quot; 2021-07-20 LTS</span></span>
<span class="line"><span>OpenJDK Runtime Environment Zulu11.50+19-CA (build 11.0.12+7-LTS)</span></span>
<span class="line"><span>OpenJDK 64-Bit Server VM Zulu11.50+19-CA (build 11.0.12+7-LTS, mixed mode)</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h3 id="实际记录" tabindex="-1"><a class="header-anchor" href="#实际记录"><span>实际记录</span></a></h3><p>查看版本</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>$ java -version</span></span>
<span class="line"><span>openjdk version &quot;1.8.0_432&quot;</span></span>
<span class="line"><span>OpenJDK Runtime Environment (build 1.8.0_432-8u432-ga~us1-0ubuntu2~22.04-ga)</span></span>
<span class="line"><span>OpenJDK 64-Bit Server VM (build 25.432-bga, mixed mode)</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>安装 sdkman</p><div class="language-sh line-numbers-mode" data-highlighter="shiki" data-ext="sh" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">curl</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;"> -s</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> &quot;https://get.sdkman.io&quot;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> | </span><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">bash</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><p>报错：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>Looking for a previous installation of SDKMAN...</span></span>
<span class="line"><span>Looking for unzip...</span></span>
<span class="line"><span>Not found.</span></span>
<span class="line"><span>======================================================================================================</span></span>
<span class="line"><span> Please install unzip on your system using your favourite package manager.</span></span>
<span class="line"><span></span></span>
<span class="line"><span> Restart after installing unzip.</span></span>
<span class="line"><span>======================================================================================================</span></span>
<span class="line"><span></span></span>
<span class="line"><span>&#39;exit 1&#39;: command failed with exit code 1.</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>需要先安装 unzip</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>sudo apt update</span></span>
<span class="line"><span>sudo apt install unzip</span></span>
<span class="line"><span>sudo apt install zip</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>重新安装，根据提示让其立刻生效</p><div class="language-sh line-numbers-mode" data-highlighter="shiki" data-ext="sh" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#0184BC;--shiki-dark:#56B6C2;"> source</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> &quot;/home/dh/.sdkman/bin/sdkman-init.sh&quot;</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><h3 id="安装-jdk11" tabindex="-1"><a class="header-anchor" href="#安装-jdk11"><span>安装 jdk11</span></a></h3><p>罗列：</p><div class="language-sh line-numbers-mode" data-highlighter="shiki" data-ext="sh" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">sdk</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> list</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> java</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> | </span><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">grep</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;"> 11</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><p>安装：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>sdk install java 11.0.26-amzn</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><p>指定：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>sdk use java 11.0.26-amzn</span></span>
<span class="line"><span>sdk default java 11.0.26-amzn</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div></div></div><p>查看</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>sdk current java</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><p>发现需要重启才行：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>$ sdk current java</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Using java version 11.0.26-amzn</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h1 id="安装-neo4j" tabindex="-1"><a class="header-anchor" href="#安装-neo4j"><span>安装 neo4j</span></a></h1><p>1）下载安装包</p><p><a href="https://neo4j.com/download-center/" target="_blank" rel="noopener noreferrer">https://neo4j.com/download-center/</a></p><figure><img src="https://img-blog.csdnimg.cn/8e98da9450de4180bdedbeecb84e3522.png?x-oss-process=image/watermark,type_d3F5LXplbmhlaQ,shadow_50,text_Q1NETiBA5Zyo5aKZ6KeS6Lmy552A55S75ZyI5ZyI,size_20,color_FFFFFF,t_70,g_se,x_16" alt="下载" tabindex="0" loading="lazy"><figcaption>下载</figcaption></figure><p>下载命令：</p><blockquote><p><a href="https://go.neo4j.com/download-thanks.html?edition=community&amp;release=4.4.29&amp;flavour=unix" target="_blank" rel="noopener noreferrer">https://go.neo4j.com/download-thanks.html?edition=community&amp;release=4.4.29&amp;flavour=unix</a></p></blockquote><p><a href="https://neo4j.com/download-thanks/?edition=community&amp;release=4.4.29&amp;flavour=unix#" target="_blank" rel="noopener noreferrer">https://neo4j.com/download-thanks/?edition=community&amp;release=4.4.29&amp;flavour=unix#</a></p><p>直接 wget 可能无法下载。所以需要添加对应的处理。</p><p>可以下载之后，然后 scp 等方式，上传到 linux 服务器。</p><p>百度云盘：链接: <a href="https://pan.baidu.com/s/13kjH0G9YDtUaLUHI-_QCgw?pwd=pt32" target="_blank" rel="noopener noreferrer">https://pan.baidu.com/s/13kjH0G9YDtUaLUHI-_QCgw?pwd=pt32</a> 提取码: pt32 复制这段内容后打开百度网盘手机App，操作更方便哦</p><ol start="2"><li>解压</li></ol><div class="language-bash line-numbers-mode" data-highlighter="shiki" data-ext="bash" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">tar</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;"> -zxvf</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> neo4j-community-4.4.29-unix.tar.gz</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><p>如下：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>$ pwd</span></span>
<span class="line"><span>/home/dh/neo4j/neo4j-community-4.4.29</span></span>
<span class="line"><span></span></span>
<span class="line"><span>$ ls</span></span>
<span class="line"><span>LICENSE.txt   NOTICE.txt  UPGRADE.txt  certificates  data    labs  licenses  plugins</span></span>
<span class="line"><span>LICENSES.txt  README.txt  bin          conf          import  lib   logs      run</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><ol start="3"><li>配置文件</li></ol><p>配置文件，在 conf 下的 neo4j.conf</p><p>主要改一下网络监听，避免 WSL 中的和 windows 中的冲突。</p><p>正常使用，不需要修改端口号。</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span># 在默认配置下，Neo4j仅接受本地连接。</span></span>
<span class="line"><span># 若要接受非本地连接，请取消注释此行：</span></span>
<span class="line"><span>dbms.default_listen_address=0.0.0.0  # 默认监听地址</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Bolt连接器</span></span>
<span class="line"><span>dbms.connector.bolt.enabled=true  # 启用Bolt连接器</span></span>
<span class="line"><span>#dbms.connector.bolt.tls_level=DISABLED</span></span>
<span class="line"><span>dbms.connector.bolt.listen_address=:17687  # Bolt连接器监听地址</span></span>
<span class="line"><span>dbms.connector.bolt.advertised_address=:17687  # Bolt连接器公告地址</span></span>
<span class="line"><span></span></span>
<span class="line"><span># HTTP连接器。可以有零个或一个HTTP连接器。</span></span>
<span class="line"><span>dbms.connector.http.enabled=true  # 启用HTTP连接器</span></span>
<span class="line"><span>dbms.connector.http.listen_address=:17474  # HTTP连接器监听地址</span></span>
<span class="line"><span>dbms.connector.http.advertised_address=:17474  # HTTP连接器公告地</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><ol start="4"><li>启动服务</li></ol><p>启动服务，neo4j根目录</p><div class="language-bash line-numbers-mode" data-highlighter="shiki" data-ext="bash" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">bin/neo4j</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> start</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><p>日志：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>Started neo4j (pid:98357). It is available at http://0.0.0.0:17474</span></span>
<span class="line"><span>There may be a short delay until the server is ready.</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div></div></div><p>日志可以在 logs/neo4j.log 中查看。</p><ol start="5"><li>其他</li></ol><p>设置开机自启可参考：<a href="https://blog.csdn.net/daidaineteasy/article/details/54864776" target="_blank" rel="noopener noreferrer">https://blog.csdn.net/daidaineteasy/article/details/54864776</a></p><p>./neo4j 参数 说明<br> start 启动<br> status 查看状态<br> stop 停止<br> restart 重启</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>bin/neo4j stop</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><ol start="6"><li>登录</li></ol><p>直接登录 <a href="http://localhost:17474/browser/" target="_blank" rel="noopener noreferrer">http://localhost:17474/browser/</a></p><p>默认账户密码：neo4j/neo4j</p><p>登录后需要修改密码，我们改成 12345678 测试，实际使用需要使用安全复杂的密码。</p><h2 id="windows-wsl-的安装路径问题" tabindex="-1"><a class="header-anchor" href="#windows-wsl-的安装路径问题"><span>windows wsl 的安装路径问题</span></a></h2><p>如果使用 windows 直接安装的 wsl</p><p>那么，对应的文件夹路径是：<code>\\\\wsl.localhost\\Ubuntu\\home\\dh</code></p><p>可以直接拷贝到这里，然后就可以在 <code>/home/dh</code> 中看到。</p><h1 id="neo4j-conf" tabindex="-1"><a class="header-anchor" href="#neo4j-conf"><span>neo4j.conf</span></a></h1><p>翻译后的参数配置：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>#*****************************************************************</span></span>
<span class="line"><span># Neo4j配置</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span># 有关更多详细信息和完整的设置列表，请参阅</span></span>
<span class="line"><span># https://neo4j.com/docs/operations-manual/current/reference/configuration-settings/</span></span>
<span class="line"><span>#*****************************************************************</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 默认数据库的名称</span></span>
<span class="line"><span>#dbms.default_database=neo4j</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 安装目录中的目录路径。</span></span>
<span class="line"><span>#dbms.directories.data=data  # 数据存储路径</span></span>
<span class="line"><span>#dbms.directories.plugins=plugins  # 插件路径</span></span>
<span class="line"><span>#dbms.directories.logs=logs  # 日志路径</span></span>
<span class="line"><span>#dbms.directories.lib=lib  # 库路径</span></span>
<span class="line"><span>#dbms.directories.run=run  # 运行路径</span></span>
<span class="line"><span>#dbms.directories.licenses=licenses  # 许可证路径</span></span>
<span class="line"><span>#dbms.directories.transaction.logs.root=data/transactions  # 事务日志根路径</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 此设置将所有 \`LOAD CSV\` 导入文件限制在 \`import\` 目录下。如果要允许从文件系统的任何位置加载文件，请删除或注释掉此行；</span></span>
<span class="line"><span># 这会引入潜在的安全问题。有关详细信息，请参阅手册中的 \`LOAD CSV\` 部分。</span></span>
<span class="line"><span>dbms.directories.import=import  # 导入文件路径</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Neo4j请求是否需要身份验证。</span></span>
<span class="line"><span># 要禁用身份验证，请取消注释此行</span></span>
<span class="line"><span>#dbms.security.auth_enabled=false</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 启用此选项以能够升级存储库到旧版本。</span></span>
<span class="line"><span>#dbms.allow_upgrade=true</span></span>
<span class="line"><span></span></span>
<span class="line"><span>#********************************************************************</span></span>
<span class="line"><span># 内存设置</span></span>
<span class="line"><span>#********************************************************************</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span># 内存设置以 &#39;k&#39; 后缀表示千字节，&#39;m&#39; 表示兆字节，&#39;g&#39; 表示吉字节。</span></span>
<span class="line"><span># 如果 Neo4j 在专用服务器上运行，则通常建议为操作系统留出约 2-4 吉字节，</span></span>
<span class="line"><span># 为 JVM 提供足够的堆空间以容纳所有事务状态和查询上下文，然后为页面缓存留下其余部分。</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Java堆大小：默认情况下，Java堆大小根据可用系统资源动态计算。</span></span>
<span class="line"><span># 取消注释以下行以设置特定的初始和最大堆大小。</span></span>
<span class="line"><span>#dbms.memory.heap.initial_size=512m  # 初始堆大小</span></span>
<span class="line"><span>#dbms.memory.heap.max_size=512m  # 最大堆大小</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 用于映射存储文件的内存量。</span></span>
<span class="line"><span># 默认的页面缓存内存假定机器专用于运行 Neo4j，并以启发式方式设置为RAM的50%，减去Java堆大小。</span></span>
<span class="line"><span>#dbms.memory.pagecache.size=10g  # 页面缓存大小</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 限制所有正在运行的事务可以消耗的内存量。</span></span>
<span class="line"><span># 默认情况下没有限制。</span></span>
<span class="line"><span>#dbms.memory.transaction.global_max_size=256m  # 全局事务最大内存大小</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 限制单个事务可以消耗的内存量。</span></span>
<span class="line"><span># 默认情况下没有限制。</span></span>
<span class="line"><span>#dbms.memory.transaction.max_size=16m  # 单个事务最大内存大小</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 事务状态位置。建议使用ON_HEAP。</span></span>
<span class="line"><span>dbms.tx_state.memory_allocation=ON_HEAP  # 事务状态内存分配方式</span></span>
<span class="line"><span></span></span>
<span class="line"><span>#*****************************************************************</span></span>
<span class="line"><span># 网络连接器配置</span></span>
<span class="line"><span>#*****************************************************************</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 在默认配置下，Neo4j仅接受本地连接。</span></span>
<span class="line"><span># 若要接受非本地连接，请取消注释此行：</span></span>
<span class="line"><span>#dbms.default_listen_address=0.0.0.0  # 默认监听地址</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 您还可以选择特定的网络接口，并为每个连接器配置非默认端口，通过设置它们的单独的listen_address。</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 服务器可被其客户端访问的地址。这可以是服务器的IP地址或DNS名称，</span></span>
<span class="line"><span># 也可以是服务器前面的反向代理的地址。此设置可以在下面为单个连接器覆盖。</span></span>
<span class="line"><span>#dbms.default_advertised_address=localhost  # 默认公告地址</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 您还可以选择特定的公告主机名或IP地址，并为每个连接器配置广告端口，通过设置它们的</span></span>
<span class="line"><span># 单独的advertised_address。</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 默认情况下，加密是关闭的。</span></span>
<span class="line"><span># 若要启用加密，需要为连接器配置一个ssl策略。</span></span>
<span class="line"><span># 有关如何定义SSL策略的详细信息，请参阅此文件中的SSL策略部分。</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Bolt连接器</span></span>
<span class="line"><span>dbms.connector.bolt.enabled=true  # 启用Bolt连接器</span></span>
<span class="line"><span>#dbms.connector.bolt.tls_level=DISABLED</span></span>
<span class="line"><span>#dbms.connector.bolt.listen_address=:7687  # Bolt连接器监听地址</span></span>
<span class="line"><span>#dbms.connector.bolt.advertised_address=:7687  # Bolt连接器公告地址</span></span>
<span class="line"><span></span></span>
<span class="line"><span># HTTP连接器。可以有零个或一个HTTP连接器。</span></span>
<span class="line"><span>dbms.connector.http.enabled=true  # 启用HTTP连接器</span></span>
<span class="line"><span>#dbms.connector.http.listen_address=:7474  # HTTP连接器监听地址</span></span>
<span class="line"><span>#dbms.connector.http.advertised_address=:7474  # HTTP连接器公告地址</span></span>
<span class="line"><span></span></span>
<span class="line"><span># HTTPS连接器。可以有零个或一个HTTPS连接器。</span></span>
<span class="line"><span>dbms.connector.https.enabled=false  # 启用HTTPS连接器</span></span>
<span class="line"><span>#dbms.connector.https.listen_address=:7473  # HTTPS连接器监听地址</span></span>
<span class="line"><span>#dbms.connector.https.advertised_address=:7473  # HTTPS连接器公告地址</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Neo4j工作线程数。</span></span>
<span class="line"><span>#dbms.threads.worker_count=</span></span>
<span class="line"><span></span></span>
<span class="line"><span>#*****************************************************************</span></span>
<span class="line"><span># SSL策略配置</span></span>
<span class="line"><span>#*****************************************************************</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 每个策略都在单独的命名空间下配置，例如</span></span>
<span class="line"><span>#    dbms.ssl.policy..*</span></span>
<span class="line"><span>#     可以是 &#39;bolt&#39;、&#39;https&#39;、&#39;cluster&#39; 或 &#39;backup&#39; 中的任何一个</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span># scope是策略将被用于的组件的名称</span></span>
<span class="line"><span># 每个需要使用ssl策略的组件都需要声明策略的至少一个设置。</span></span>
<span class="line"><span># 允许的值为 &#39;bolt&#39;、&#39;https&#39;、&#39;cluster&#39; 或 &#39;backup&#39;。</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 例如，如果bolt和https连接器应该使用相同的策略，可以声明如下：</span></span>
<span class="line"><span>#   dbms.ssl.policy.bolt.base_directory=certificates/default</span></span>
<span class="line"><span>#   dbms.ssl.policy.https.base_directory=certificates/default</span></span>
<span class="line"><span># 但是，强烈建议不要为多个范围使用相同的密钥对。</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 注意：必须配置连接器以支持/要求SSL/TLS，才能实际使用策略。</span></span>
<span class="line"><span># 请参阅：dbms.connector.*.tls_level</span></span>
<span class="line"><span></span></span>
<span class="line"><span># SSL设置（dbms.ssl.policy..*）</span></span>
<span class="line"><span>#  .base_directory       SSL策略路径的基本目录。SSL配置中的所有相对路径将从基本目录解析。</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span>#  .private_key          相对于 &#39;.base_directory&#39; 的密钥文件路径。</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span>#  .private_key_password 私钥的密码。</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span>#  .public_certificate   相对于 &#39;.base_directory&#39; 的公共证书文件路径。</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span>#  .trusted_dir          包含受信任证书的目录路径。</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span>#  .revoked_dir          包含证书吊销列表（CRLs）的目录路径。</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span>#  .verify_hostname      如果为true，则服务器将验证客户端用于连接的主机名。</span></span>
<span class="line"><span>#                        为了使此功能正常工作，服务器公共证书必须具有有效的CN和/或匹配的Subject Alternative Names。</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span>#  .client_auth          客户端应该如何被授权。可能的值为：&#39;none&#39;、&#39;optional&#39;、&#39;require&#39;。</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span>#  .tls_versions         允许的TLS版本的逗号分隔列表。默认情况下只允许TLSv1.2。</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span>#  .trust_all            将此设置为&#39;true&#39;将忽略信任库，信任所有客户端和服务器。</span></span>
<span class="line"><span>#                        不鼓励使用此模式。它会提供加密但没有安全性。</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span>#  .ciphers              允许密码的逗号分隔列表。默认密码是JVM平台的默认值。</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Bolt SSL配置</span></span>
<span class="line"><span>dbms.ssl.policy.bolt.enabled=true  # 启用Bolt SSL</span></span>
<span class="line"><span>dbms.ssl.policy.bolt.base_directory=certificates/bolt  # Bolt SSL基本目录</span></span>
<span class="line"><span>dbms.ssl.policy.bolt.private_key=private.key  # 密钥文件路径</span></span>
<span class="line"><span>dbms.ssl.policy.bolt.public_certificate=public.crt  # 公共证书文件路径</span></span>
<span class="line"><span>dbms.ssl.policy.bolt.client_auth=NONE  # 客户端授权设置</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Https SSL配置</span></span>
<span class="line"><span>dbms.ssl.policy.https.enabled=true  # 启用HTTPS SSL</span></span>
<span class="line"><span>dbms.ssl.policy.https.base_directory=certificates/https  # HTTPS SSL基本目录</span></span>
<span class="line"><span>dbms.ssl.policy.https.private_key=private.key  # 密钥文件路径</span></span>
<span class="line"><span>dbms.ssl.policy.https.public_certificate=public.crt  # 公共证书文件路径</span></span>
<span class="line"><span>dbms.ssl.policy.https.client_auth=NONE  # 客户端授权设置</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 集群 SSL 配置</span></span>
<span class="line"><span>dbms.ssl.policy.cluster.enabled=true  # 启用集群 SSL</span></span>
<span class="line"><span>dbms.ssl.policy.cluster.base_directory=certificates/cluster  # 集群 SSL 基本目录</span></span>
<span class="line"><span>dbms.ssl.policy.cluster.private_key=private.key  # 密钥文件路径</span></span>
<span class="line"><span>dbms.ssl.policy.cluster.public_certificate=public.crt  # 公共证书文件路径</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 备份 SSL 配置</span></span>
<span class="line"><span>dbms.ssl.policy.backup.enabled=true  # 启用备份 SSL</span></span>
<span class="line"><span>dbms.ssl.policy.backup.base_directory=certificates/backup  # 备份 SSL 基本目录</span></span>
<span class="line"><span>dbms.ssl.policy.backup.private_key=private.key  # 密钥文件路径</span></span>
<span class="line"><span>dbms.ssl.policy.backup.public_certificate=public.crt  # 公共证书文件路径</span></span>
<span class="line"><span></span></span>
<span class="line"><span>#*****************************************************************</span></span>
<span class="line"><span># 日志配置</span></span>
<span class="line"><span>#*****************************************************************</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 要启用HTTP日志，请取消注释此行</span></span>
<span class="line"><span>#dbms.logs.http.enabled=true</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 保留的HTTP日志数量。</span></span>
<span class="line"><span>#dbms.logs.http.rotation.keep_number=5</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 每个保留的HTTP日志的大小。</span></span>
<span class="line"><span>#dbms.logs.http.rotation.size=20m</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 要启用GC日志，请取消注释此行</span></span>
<span class="line"><span>#dbms.logs.gc.enabled=true</span></span>
<span class="line"><span></span></span>
<span class="line"><span># GC日志选项</span></span>
<span class="line"><span># 请参阅 https://docs.oracle.com/en/java/javase/11/tools/java.html#GUID-BE93ABDC-999C-4CB5-A88B-1994AAAC74D5</span></span>
<span class="line"><span>#dbms.logs.gc.options=-Xlog:gc*,safepoint,age*=trace</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 保留的GC日志数量。</span></span>
<span class="line"><span>#dbms.logs.gc.rotation.keep_number=5</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 每个保留的GC日志的大小。</span></span>
<span class="line"><span>#dbms.logs.gc.rotation.size=20m</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 调试日志的日志级别。可以是 DEBUG、INFO、WARN 和 ERROR 中的一个。请注意，以 DEBUG 级别记录日志可能非常冗长。</span></span>
<span class="line"><span>#dbms.logs.debug.level=INFO</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 调试日志轮换的大小阈值。如果设置为零，则不会发生轮换。接受二进制后缀 &quot;k&quot;、&quot;m&quot; 或 &quot;g&quot;。</span></span>
<span class="line"><span>#dbms.logs.debug.rotation.size=20m</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 内部日志的最大历史文件数。</span></span>
<span class="line"><span>#dbms.logs.debug.rotation.keep_number=7</span></span>
<span class="line"><span></span></span>
<span class="line"><span>#*****************************************************************</span></span>
<span class="line"><span># 其他配置</span></span>
<span class="line"><span>#*****************************************************************</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 启用此项以指定除默认解析器外的解析器。</span></span>
<span class="line"><span>#cypher.default_language_version=3.5</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 确定Cypher是否允许在使用&#39;LOAD CSV&#39;时使用文件URL。</span></span>
<span class="line"><span># 将此值设置为\`false\`将导致Neo4j失败\`LOAD CSV\`从文件系统加载数据的子句。</span></span>
<span class="line"><span>#dbms.security.allow_csv_import_from_file_urls=true</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Access-Control-Allow-Origin 头部的值在任何HTTP或HTTPS连接器上发送。</span></span>
<span class="line"><span># 默认为&#39;*&#39;，允许最广泛的兼容性。请注意，此处提供的任何URI都会将HTTP/HTTPS访问限制为该URI。</span></span>
<span class="line"><span>#dbms.security.http_access_control_allow_origin=*</span></span>
<span class="line"><span></span></span>
<span class="line"><span># HTTP Strict-Transport-Security（HSTS）响应头的值。此头告诉浏览器，一个网页应该只能使用HTTPS而不是HTTP进行访问。</span></span>
<span class="line"><span># 它附加到每个HTTPS响应。默认情况下未设置，因此不发送&#39;Strict-Transport-Security&#39;头。该值应包含诸如&#39;max-age&#39;、&#39;includeSubDomains&#39;和&#39;preload&#39;等指令。</span></span>
<span class="line"><span>#dbms.security.http_strict_transport_security=</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 执行恢复和备份所需的事务日志的保留策略。</span></span>
<span class="line"><span>dbms.tx_log.rotation.retention_policy=1 days  # 事务日志保留策略</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 是否任何此实例上的数据库默认为只读。</span></span>
<span class="line"><span># 如果为false，则可以使用dbms.database.read_only将单个数据库标记为只读。</span></span>
<span class="line"><span># 如果为true，则可以使用dbms.databases.writable将单个数据库标记为可写。</span></span>
<span class="line"><span>#dbms.databases.default_to_read_only=false</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 包含JAX-RS资源的JAX-RS包的逗号分隔列表，每个挂载点一个包名。</span></span>
<span class="line"><span># 所列的包名将在指定的挂载点下加载。</span></span>
<span class="line"><span># 取消注释此行以挂载 neo4j-server-examples 中的 org.neo4j.examples.server.unmanaged.HelloWorldResource.java，</span></span>
<span class="line"><span># 结果的最终URL为http://localhost:7474/examples/unmanaged/helloworld/{nodeId}</span></span>
<span class="line"><span>#dbms.unmanaged_extension_classes=org.neo4j.examples.server.unmanaged=/examples/unmanaged</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 允许完全访问数据库的存储过程和用户定义函数的逗号分隔列表，</span></span>
<span class="line"><span># 通过不受支持/不安全的内部API。默认情况下未配置此项，以防止潜在的安全风险。</span></span>
<span class="line"><span>#dbms.security.procedures.unrestricted=my.extensions.example,my.procedures.*</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 用于默认加载的存储过程的逗号分隔列表。</span></span>
<span class="line"><span># 如果不配置此项，将加载找到的所有存储过程。</span></span>
<span class="line"><span>#dbms.security.procedures.allowlist=apoc.coll.*,apoc.load.*,gds.*</span></span>
<span class="line"><span></span></span>
<span class="line"><span>#********************************************************************</span></span>
<span class="line"><span># JVM 参数</span></span>
<span class="line"><span>#********************************************************************</span></span>
<span class="line"><span></span></span>
<span class="line"><span># G1GC通常在吞吐量和尾部延迟之间取得了良好的平衡，而没有太多调整。</span></span>
<span class="line"><span>dbms.jvm.additional=-XX:+UseG1GC</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 使常见的异常继续产生堆栈跟踪，以便可以调试，而不管日志如何频繁地旋转。</span></span>
<span class="line"><span>dbms.jvm.additional=-XX:-OmitStackTraceInFastThrow</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 在启动数据库之前，确保“initmemory”不仅被分配，而且被提交到进程中。</span></span>
<span class="line"><span># 这减少了内存碎片，增加了透明大页的有效性。它还减少了由于堆增长的GC事件导致性能下降的可能性，</span></span>
<span class="line"><span># 在这种事件中，可用页面缓存的减少导致平均IO响应时间的增加。</span></span>
<span class="line"><span># 如果此标志降低性能，请尝试减小堆内存。</span></span>
<span class="line"><span>dbms.jvm.additional=-XX:+AlwaysPreTouch</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 信任非静态最终字段确实是最终的。</span></span>
<span class="line"><span># 这允许更多的优化，提高了整体性能。</span></span>
<span class="line"><span># 注意：如果使用嵌入模式，或者有使用反射或序列化更改最终字段值的扩展或依赖关系，请禁用此选项！</span></span>
<span class="line"><span>dbms.jvm.additional=-XX:+UnlockExperimentalVMOptions</span></span>
<span class="line"><span>dbms.jvm.additional=-XX:+TrustFinalNonStaticFields</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 禁用显式垃圾回收，这有时由JDK本身调用。</span></span>
<span class="line"><span>dbms.jvm.additional=-XX:+DisableExplicitGC</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 增加可以内联的最大嵌套调用数，从 9（默认值）增加到 15</span></span>
<span class="line"><span>dbms.jvm.additional=-XX:MaxInlineLevel=15</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 禁用偏向锁定</span></span>
<span class="line"><span>dbms.jvm.additional=-XX:-UseBiasedLocking</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 限制JDK缓冲区缓存大小为256 KB</span></span>
<span class="line"><span>dbms.jvm.additional=-Djdk.nio.maxCachedBufferSize=262144</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 通过允许直接无清理器缓冲区来在Netty中更有效地分配缓冲区。</span></span>
<span class="line"><span>dbms.jvm.additional=-Dio.netty.tryReflectionSetAccessible=true</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 在内存不足错误的第一次出现时退出JVM。最好在发生内存不足错误时重新启动VM。</span></span>
<span class="line"><span># dbms.jvm.additional=-XX:+ExitOnOutOfMemoryError</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 将Diffie Hellman（DH）密钥大小从默认的1024扩展到2048，用于在服务器TLS握手中使用的DH-RSA密码套件。</span></span>
<span class="line"><span># 这是为了保护服务器免受潜在的被动窃听。</span></span>
<span class="line"><span>dbms.jvm.additional=-Djdk.tls.ephemeralDHKeySize=2048</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 这缓解了DDoS向量。</span></span>
<span class="line"><span>dbms.jvm.additional=-Djdk.tls.rejectClientInitiatedRenegotiation=true</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 启用远程调试</span></span>
<span class="line"><span>#dbms.jvm.additional=-agentlib:jdwp=transport=dt_socket,server=y,suspend=n,address=*:5005</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 此过滤器阻止通过java对象序列化反序</span></span>
<span class="line"><span></span></span>
<span class="line"><span>列化任意对象，以防止潜在的漏洞。</span></span>
<span class="line"><span># 默认情况下，此过滤器将所有neo4j类列入白名单，以及来自hazelcast库和java标准库的类。</span></span>
<span class="line"><span># 仅专业用户应更改这些默认值！</span></span>
<span class="line"><span># 有关详细信息（包括过滤器语法），请参阅：https://openjdk.java.net/jeps/290</span></span>
<span class="line"><span>#dbms.jvm.additional=-Djdk.serialFilter=java.**;org.neo4j.**;com.neo4j.**;com.hazelcast.**;net.sf.ehcache.Element;com.sun.proxy.*;org.openjdk.jmh.**;!*</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 将默认飞行记录器堆栈采样深度从64增加到256，以避免在进行剖析时截断帧。</span></span>
<span class="line"><span>dbms.jvm.additional=-XX:FlightRecorderOptions=stackdepth=256</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 允许分析器在保护点之间进行采样。没有此选项，采样分析器可能产生较不准确的结果。</span></span>
<span class="line"><span>dbms.jvm.additional=-XX:+UnlockDiagnosticVMOptions</span></span>
<span class="line"><span>dbms.jvm.additional=-XX:+DebugNonSafepoints</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 禁用日志记录JMX端点。</span></span>
<span class="line"><span>dbms.jvm.additional=-Dlog4j2.disable.jmx=true</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 限制JVM元空间和代码缓存以允许垃圾回收。由Cypher用于代码生成，可能会无限增长，除非受到限制。</span></span>
<span class="line"><span># 在内存受限制的环境中很有用</span></span>
<span class="line"><span>#dbms.jvm.additional=-XX:MaxMetaspaceSize=1024m</span></span>
<span class="line"><span>#dbms.jvm.additional=-XX:ReservedCodeCacheSize=512m</span></span>
<span class="line"><span></span></span>
<span class="line"><span>#********************************************************************</span></span>
<span class="line"><span># 包装器Windows NT/2000/XP服务属性</span></span>
<span class="line"><span>#********************************************************************</span></span>
<span class="line"><span># 警告 - 当使用此配置文件的应用程序已安装为服务时，不要修改这些属性。</span></span>
<span class="line"><span># 在修改此部分之前，请卸载服务。然后可以重新安装服务。</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 服务的名称</span></span>
<span class="line"><span>dbms.windows_service_name=neo4j</span></span>
<span class="line"><span></span></span>
<span class="line"><span>#********************************************************************</span></span>
<span class="line"><span># 其他Neo4j系统属性</span></span>
<span class="line"><span>#********************************************************************</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>原始如下：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>$ cat neo4j.conf</span></span>
<span class="line"><span>#*****************************************************************</span></span>
<span class="line"><span># Neo4j configuration</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span># For more details and a complete list of settings, please see</span></span>
<span class="line"><span># https://neo4j.com/docs/operations-manual/current/reference/configuration-settings/</span></span>
<span class="line"><span>#*****************************************************************</span></span>
<span class="line"><span></span></span>
<span class="line"><span># The name of the default database</span></span>
<span class="line"><span>#dbms.default_database=neo4j</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Paths of directories in the installation.</span></span>
<span class="line"><span>#dbms.directories.data=data</span></span>
<span class="line"><span>#dbms.directories.plugins=plugins</span></span>
<span class="line"><span>#dbms.directories.logs=logs</span></span>
<span class="line"><span>#dbms.directories.lib=lib</span></span>
<span class="line"><span>#dbms.directories.run=run</span></span>
<span class="line"><span>#dbms.directories.licenses=licenses</span></span>
<span class="line"><span>#dbms.directories.transaction.logs.root=data/transactions</span></span>
<span class="line"><span></span></span>
<span class="line"><span># This setting constrains all \`LOAD CSV\` import files to be under the \`import\` directory. Remove or comment it out to</span></span>
<span class="line"><span># allow files to be loaded from anywhere in the filesystem; this introduces possible security problems. See the</span></span>
<span class="line"><span># \`LOAD CSV\` section of the manual for details.</span></span>
<span class="line"><span>dbms.directories.import=import</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Whether requests to Neo4j are authenticated.</span></span>
<span class="line"><span># To disable authentication, uncomment this line</span></span>
<span class="line"><span>#dbms.security.auth_enabled=false</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Enable this to be able to upgrade a store from an older version.</span></span>
<span class="line"><span>#dbms.allow_upgrade=true</span></span>
<span class="line"><span></span></span>
<span class="line"><span>#********************************************************************</span></span>
<span class="line"><span># Memory Settings</span></span>
<span class="line"><span>#********************************************************************</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span># Memory settings are specified kilobytes with the &#39;k&#39; suffix, megabytes with</span></span>
<span class="line"><span># &#39;m&#39; and gigabytes with &#39;g&#39;.</span></span>
<span class="line"><span># If Neo4j is running on a dedicated server, then it is generally recommended</span></span>
<span class="line"><span># to leave about 2-4 gigabytes for the operating system, give the JVM enough</span></span>
<span class="line"><span># heap to hold all your transaction state and query context, and then leave the</span></span>
<span class="line"><span># rest for the page cache.</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Java Heap Size: by default the Java heap size is dynamically calculated based</span></span>
<span class="line"><span># on available system resources. Uncomment these lines to set specific initial</span></span>
<span class="line"><span># and maximum heap size.</span></span>
<span class="line"><span>#dbms.memory.heap.initial_size=512m</span></span>
<span class="line"><span>#dbms.memory.heap.max_size=512m</span></span>
<span class="line"><span></span></span>
<span class="line"><span># The amount of memory to use for mapping the store files.</span></span>
<span class="line"><span># The default page cache memory assumes the machine is dedicated to running</span></span>
<span class="line"><span># Neo4j, and is heuristically set to 50% of RAM minus the Java heap size.</span></span>
<span class="line"><span>#dbms.memory.pagecache.size=10g</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Limit the amount of memory that all of the running transaction can consume.</span></span>
<span class="line"><span># By default there is no limit.</span></span>
<span class="line"><span>#dbms.memory.transaction.global_max_size=256m</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Limit the amount of memory that a single transaction can consume.</span></span>
<span class="line"><span># By default there is no limit.</span></span>
<span class="line"><span>#dbms.memory.transaction.max_size=16m</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Transaction state location. It is recommended to use ON_HEAP.</span></span>
<span class="line"><span>dbms.tx_state.memory_allocation=ON_HEAP</span></span>
<span class="line"><span></span></span>
<span class="line"><span>#*****************************************************************</span></span>
<span class="line"><span># Network connector configuration</span></span>
<span class="line"><span>#*****************************************************************</span></span>
<span class="line"><span></span></span>
<span class="line"><span># With default configuration Neo4j only accepts local connections.</span></span>
<span class="line"><span># To accept non-local connections, uncomment this line:</span></span>
<span class="line"><span>#dbms.default_listen_address=0.0.0.0</span></span>
<span class="line"><span></span></span>
<span class="line"><span># You can also choose a specific network interface, and configure a non-default</span></span>
<span class="line"><span># port for each connector, by setting their individual listen_address.</span></span>
<span class="line"><span></span></span>
<span class="line"><span># The address at which this server can be reached by its clients. This may be the server&#39;s IP address or DNS name, or</span></span>
<span class="line"><span># it may be the address of a reverse proxy which sits in front of the server. This setting may be overridden for</span></span>
<span class="line"><span># individual connectors below.</span></span>
<span class="line"><span>#dbms.default_advertised_address=localhost</span></span>
<span class="line"><span></span></span>
<span class="line"><span># You can also choose a specific advertised hostname or IP address, and</span></span>
<span class="line"><span># configure an advertised port for each connector, by setting their</span></span>
<span class="line"><span># individual advertised_address.</span></span>
<span class="line"><span></span></span>
<span class="line"><span># By default, encryption is turned off.</span></span>
<span class="line"><span># To turn on encryption, an ssl policy for the connector needs to be configured</span></span>
<span class="line"><span># Read more in SSL policy section in this file for how to define a SSL policy.</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Bolt connector</span></span>
<span class="line"><span>dbms.connector.bolt.enabled=true</span></span>
<span class="line"><span>#dbms.connector.bolt.tls_level=DISABLED</span></span>
<span class="line"><span>#dbms.connector.bolt.listen_address=:7687</span></span>
<span class="line"><span>#dbms.connector.bolt.advertised_address=:7687</span></span>
<span class="line"><span></span></span>
<span class="line"><span># HTTP Connector. There can be zero or one HTTP connectors.</span></span>
<span class="line"><span>dbms.connector.http.enabled=true</span></span>
<span class="line"><span>#dbms.connector.http.listen_address=:7474</span></span>
<span class="line"><span>#dbms.connector.http.advertised_address=:7474</span></span>
<span class="line"><span></span></span>
<span class="line"><span># HTTPS Connector. There can be zero or one HTTPS connectors.</span></span>
<span class="line"><span>dbms.connector.https.enabled=false</span></span>
<span class="line"><span>#dbms.connector.https.listen_address=:7473</span></span>
<span class="line"><span>#dbms.connector.https.advertised_address=:7473</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Number of Neo4j worker threads.</span></span>
<span class="line"><span>#dbms.threads.worker_count=</span></span>
<span class="line"><span></span></span>
<span class="line"><span>#*****************************************************************</span></span>
<span class="line"><span># SSL policy configuration</span></span>
<span class="line"><span>#*****************************************************************</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Each policy is configured under a separate namespace, e.g.</span></span>
<span class="line"><span>#    dbms.ssl.policy..*</span></span>
<span class="line"><span>#     can be any of &#39;bolt&#39;, &#39;https&#39;, &#39;cluster&#39; or &#39;backup&#39;</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span># The scope is the name of the component where the policy will be used</span></span>
<span class="line"><span># Each component where the use of an ssl policy is desired needs to declare at least one setting of the policy.</span></span>
<span class="line"><span># Allowable values are &#39;bolt&#39;, &#39;https&#39;, &#39;cluster&#39; or &#39;backup&#39;.</span></span>
<span class="line"><span></span></span>
<span class="line"><span># E.g if bolt and https connectors should use the same policy, the following could be declared</span></span>
<span class="line"><span>#   dbms.ssl.policy.bolt.base_directory=certificates/default</span></span>
<span class="line"><span>#   dbms.ssl.policy.https.base_directory=certificates/default</span></span>
<span class="line"><span># However, it&#39;s strongly encouraged to not use the same key pair for multiple scopes.</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span># N.B: Note that a connector must be configured to support/require</span></span>
<span class="line"><span>#      SSL/TLS for the policy to actually be utilized.</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span># see: dbms.connector.*.tls_level</span></span>
<span class="line"><span></span></span>
<span class="line"><span># SSL settings (dbms.ssl.policy..*)</span></span>
<span class="line"><span>#  .base_directory       Base directory for SSL policies paths. All relative paths within the</span></span>
<span class="line"><span>#                        SSL configuration will be resolved from the base dir.</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span>#  .private_key          A path to the key file relative to the &#39;.base_directory&#39;.</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span>#  .private_key_password The password for the private key.</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span>#  .public_certificate   A path to the public certificate file relative to the &#39;.base_directory&#39;.</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span>#  .trusted_dir          A path to a directory containing trusted certificates.</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span>#  .revoked_dir          Path to the directory with Certificate Revocation Lists (CRLs).</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span>#  .verify_hostname      If true, the server will verify the hostname that the client uses to connect with. In order</span></span>
<span class="line"><span>#                        for this to work, the server public certificate must have a valid CN and/or matching</span></span>
<span class="line"><span>#                        Subject Alternative Names.</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span>#  .client_auth          How the client should be authorized. Possible values are: &#39;none&#39;, &#39;optional&#39;, &#39;require&#39;.</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span>#  .tls_versions         A comma-separated list of allowed TLS versions. By default only TLSv1.2 is allowed.</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span>#  .trust_all            Setting this to &#39;true&#39; will ignore the trust truststore, trusting all clients and servers.</span></span>
<span class="line"><span>#                        Use of this mode is discouraged. It would offer encryption but no security.</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span>#  .ciphers              A comma-separated list of allowed ciphers. The default ciphers are the defaults of</span></span>
<span class="line"><span>#                        the JVM platform.</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Bolt SSL configuration</span></span>
<span class="line"><span>#dbms.ssl.policy.bolt.enabled=true</span></span>
<span class="line"><span>#dbms.ssl.policy.bolt.base_directory=certificates/bolt</span></span>
<span class="line"><span>#dbms.ssl.policy.bolt.private_key=private.key</span></span>
<span class="line"><span>#dbms.ssl.policy.bolt.public_certificate=public.crt</span></span>
<span class="line"><span>#dbms.ssl.policy.bolt.client_auth=NONE</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Https SSL configuration</span></span>
<span class="line"><span>#dbms.ssl.policy.https.enabled=true</span></span>
<span class="line"><span>#dbms.ssl.policy.https.base_directory=certificates/https</span></span>
<span class="line"><span>#dbms.ssl.policy.https.private_key=private.key</span></span>
<span class="line"><span>#dbms.ssl.policy.https.public_certificate=public.crt</span></span>
<span class="line"><span>#dbms.ssl.policy.https.client_auth=NONE</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Cluster SSL configuration</span></span>
<span class="line"><span>#dbms.ssl.policy.cluster.enabled=true</span></span>
<span class="line"><span>#dbms.ssl.policy.cluster.base_directory=certificates/cluster</span></span>
<span class="line"><span>#dbms.ssl.policy.cluster.private_key=private.key</span></span>
<span class="line"><span>#dbms.ssl.policy.cluster.public_certificate=public.crt</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Backup SSL configuration</span></span>
<span class="line"><span>#dbms.ssl.policy.backup.enabled=true</span></span>
<span class="line"><span>#dbms.ssl.policy.backup.base_directory=certificates/backup</span></span>
<span class="line"><span>#dbms.ssl.policy.backup.private_key=private.key</span></span>
<span class="line"><span>#dbms.ssl.policy.backup.public_certificate=public.crt</span></span>
<span class="line"><span></span></span>
<span class="line"><span>#*****************************************************************</span></span>
<span class="line"><span># Logging configuration</span></span>
<span class="line"><span>#*****************************************************************</span></span>
<span class="line"><span></span></span>
<span class="line"><span># To enable HTTP logging, uncomment this line</span></span>
<span class="line"><span>#dbms.logs.http.enabled=true</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Number of HTTP logs to keep.</span></span>
<span class="line"><span>#dbms.logs.http.rotation.keep_number=5</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Size of each HTTP log that is kept.</span></span>
<span class="line"><span>#dbms.logs.http.rotation.size=20m</span></span>
<span class="line"><span></span></span>
<span class="line"><span># To enable GC Logging, uncomment this line</span></span>
<span class="line"><span>#dbms.logs.gc.enabled=true</span></span>
<span class="line"><span></span></span>
<span class="line"><span># GC Logging Options</span></span>
<span class="line"><span># see https://docs.oracle.com/en/java/javase/11/tools/java.html#GUID-BE93ABDC-999C-4CB5-A88B-1994AAAC74D5</span></span>
<span class="line"><span>#dbms.logs.gc.options=-Xlog:gc*,safepoint,age*=trace</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Number of GC logs to keep.</span></span>
<span class="line"><span>#dbms.logs.gc.rotation.keep_number=5</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Size of each GC log that is kept.</span></span>
<span class="line"><span>#dbms.logs.gc.rotation.size=20m</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Log level for the debug log. One of DEBUG, INFO, WARN and ERROR. Be aware that logging at DEBUG level can be very verbose.</span></span>
<span class="line"><span>#dbms.logs.debug.level=INFO</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Size threshold for rotation of the debug log. If set to zero then no rotation will occur. Accepts a binary suffix &quot;k&quot;,</span></span>
<span class="line"><span># &quot;m&quot; or &quot;g&quot;.</span></span>
<span class="line"><span>#dbms.logs.debug.rotation.size=20m</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Maximum number of history files for the internal log.</span></span>
<span class="line"><span>#dbms.logs.debug.rotation.keep_number=7</span></span>
<span class="line"><span></span></span>
<span class="line"><span>#*****************************************************************</span></span>
<span class="line"><span># Miscellaneous configuration</span></span>
<span class="line"><span>#*****************************************************************</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Enable this to specify a parser other than the default one.</span></span>
<span class="line"><span>#cypher.default_language_version=3.5</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Determines if Cypher will allow using file URLs when loading data using</span></span>
<span class="line"><span># \`LOAD CSV\`. Setting this value to \`false\` will cause Neo4j to fail \`LOAD CSV\`</span></span>
<span class="line"><span># clauses that load data from the file system.</span></span>
<span class="line"><span>#dbms.security.allow_csv_import_from_file_urls=true</span></span>
<span class="line"><span></span></span>
<span class="line"><span></span></span>
<span class="line"><span># Value of the Access-Control-Allow-Origin header sent over any HTTP or HTTPS</span></span>
<span class="line"><span># connector. This defaults to &#39;*&#39;, which allows broadest compatibility. Note</span></span>
<span class="line"><span># that any URI provided here limits HTTP/HTTPS access to that URI only.</span></span>
<span class="line"><span>#dbms.security.http_access_control_allow_origin=*</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Value of the HTTP Strict-Transport-Security (HSTS) response header. This header</span></span>
<span class="line"><span># tells browsers that a webpage should only be accessed using HTTPS instead of HTTP.</span></span>
<span class="line"><span># It is attached to every HTTPS response. Setting is not set by default so</span></span>
<span class="line"><span># &#39;Strict-Transport-Security&#39; header is not sent. Value is expected to contain</span></span>
<span class="line"><span># directives like &#39;max-age&#39;, &#39;includeSubDomains&#39; and &#39;preload&#39;.</span></span>
<span class="line"><span>#dbms.security.http_strict_transport_security=</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Retention policy for transaction logs needed to perform recovery and backups.</span></span>
<span class="line"><span>dbms.tx_log.rotation.retention_policy=1 days</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Whether or not any database on this instance are read_only by default.</span></span>
<span class="line"><span># If false, individual databases may be marked as read_only using dbms.database.read_only.</span></span>
<span class="line"><span># If true, individual databases may be marked as writable using dbms.databases.writable.</span></span>
<span class="line"><span>#dbms.databases.default_to_read_only=false</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Comma separated list of JAX-RS packages containing JAX-RS resources, one</span></span>
<span class="line"><span># package name for each mountpoint. The listed package names will be loaded</span></span>
<span class="line"><span># under the mountpoints specified. Uncomment this line to mount the</span></span>
<span class="line"><span># org.neo4j.examples.server.unmanaged.HelloWorldResource.java from</span></span>
<span class="line"><span># neo4j-server-examples under /examples/unmanaged, resulting in a final URL of</span></span>
<span class="line"><span># http://localhost:7474/examples/unmanaged/helloworld/{nodeId}</span></span>
<span class="line"><span>#dbms.unmanaged_extension_classes=org.neo4j.examples.server.unmanaged=/examples/unmanaged</span></span>
<span class="line"><span></span></span>
<span class="line"><span># A comma separated list of procedures and user defined functions that are allowed</span></span>
<span class="line"><span># full access to the database through unsupported/insecure internal APIs.</span></span>
<span class="line"><span>#dbms.security.procedures.unrestricted=my.extensions.example,my.procedures.*</span></span>
<span class="line"><span></span></span>
<span class="line"><span># A comma separated list of procedures to be loaded by default.</span></span>
<span class="line"><span># Leaving this unconfigured will load all procedures found.</span></span>
<span class="line"><span>#dbms.security.procedures.allowlist=apoc.coll.*,apoc.load.*,gds.*</span></span>
<span class="line"><span></span></span>
<span class="line"><span>#********************************************************************</span></span>
<span class="line"><span># JVM Parameters</span></span>
<span class="line"><span>#********************************************************************</span></span>
<span class="line"><span></span></span>
<span class="line"><span># G1GC generally strikes a good balance between throughput and tail</span></span>
<span class="line"><span># latency, without too much tuning.</span></span>
<span class="line"><span>dbms.jvm.additional=-XX:+UseG1GC</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Have common exceptions keep producing stack traces, so they can be</span></span>
<span class="line"><span># debugged regardless of how often logs are rotated.</span></span>
<span class="line"><span>dbms.jvm.additional=-XX:-OmitStackTraceInFastThrow</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Make sure that \`initmemory\` is not only allocated, but committed to</span></span>
<span class="line"><span># the process, before starting the database. This reduces memory</span></span>
<span class="line"><span># fragmentation, increasing the effectiveness of transparent huge</span></span>
<span class="line"><span># pages. It also reduces the possibility of seeing performance drop</span></span>
<span class="line"><span># due to heap-growing GC events, where a decrease in available page</span></span>
<span class="line"><span># cache leads to an increase in mean IO response time.</span></span>
<span class="line"><span># Try reducing the heap memory, if this flag degrades performance.</span></span>
<span class="line"><span>dbms.jvm.additional=-XX:+AlwaysPreTouch</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Trust that non-static final fields are really final.</span></span>
<span class="line"><span># This allows more optimizations and improves overall performance.</span></span>
<span class="line"><span># NOTE: Disable this if you use embedded mode, or have extensions or dependencies that may use reflection or</span></span>
<span class="line"><span># serialization to change the value of final fields!</span></span>
<span class="line"><span>dbms.jvm.additional=-XX:+UnlockExperimentalVMOptions</span></span>
<span class="line"><span>dbms.jvm.additional=-XX:+TrustFinalNonStaticFields</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Disable explicit garbage collection, which is occasionally invoked by the JDK itself.</span></span>
<span class="line"><span>dbms.jvm.additional=-XX:+DisableExplicitGC</span></span>
<span class="line"><span></span></span>
<span class="line"><span>#Increase maximum number of nested calls that can be inlined from 9 (default) to 15</span></span>
<span class="line"><span>dbms.jvm.additional=-XX:MaxInlineLevel=15</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Disable biased locking</span></span>
<span class="line"><span>dbms.jvm.additional=-XX:-UseBiasedLocking</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Restrict size of cached JDK buffers to 256 KB</span></span>
<span class="line"><span>dbms.jvm.additional=-Djdk.nio.maxCachedBufferSize=262144</span></span>
<span class="line"><span></span></span>
<span class="line"><span># More efficient buffer allocation in Netty by allowing direct no cleaner buffers.</span></span>
<span class="line"><span>dbms.jvm.additional=-Dio.netty.tryReflectionSetAccessible=true</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Exits JVM on the first occurrence of an out-of-memory error. Its preferable to restart VM in case of out of memory errors.</span></span>
<span class="line"><span># dbms.jvm.additional=-XX:+ExitOnOutOfMemoryError</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Expand Diffie Hellman (DH) key size from default 1024 to 2048 for DH-RSA cipher suites used in server TLS handshakes.</span></span>
<span class="line"><span># This is to protect the server from any potential passive eavesdropping.</span></span>
<span class="line"><span>dbms.jvm.additional=-Djdk.tls.ephemeralDHKeySize=2048</span></span>
<span class="line"><span></span></span>
<span class="line"><span># This mitigates a DDoS vector.</span></span>
<span class="line"><span>dbms.jvm.additional=-Djdk.tls.rejectClientInitiatedRenegotiation=true</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Enable remote debugging</span></span>
<span class="line"><span>#dbms.jvm.additional=-agentlib:jdwp=transport=dt_socket,server=y,suspend=n,address=*:5005</span></span>
<span class="line"><span></span></span>
<span class="line"><span># This filter prevents deserialization of arbitrary objects via java object serialization, addressing potential vulnerabilities.</span></span>
<span class="line"><span># By default this filter whitelists all neo4j classes, as well as classes from the hazelcast library and the java standard library.</span></span>
<span class="line"><span># These defaults should only be modified by expert users!</span></span>
<span class="line"><span># For more details (including filter syntax) see: https://openjdk.java.net/jeps/290</span></span>
<span class="line"><span>#dbms.jvm.additional=-Djdk.serialFilter=java.**;org.neo4j.**;com.neo4j.**;com.hazelcast.**;net.sf.ehcache.Element;com.sun.proxy.*;org.openjdk.jmh.**;!*</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Increase the default flight recorder stack sampling depth from 64 to 256, to avoid truncating frames when profiling.</span></span>
<span class="line"><span>dbms.jvm.additional=-XX:FlightRecorderOptions=stackdepth=256</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Allow profilers to sample between safepoints. Without this, sampling profilers may produce less accurate results.</span></span>
<span class="line"><span>dbms.jvm.additional=-XX:+UnlockDiagnosticVMOptions</span></span>
<span class="line"><span>dbms.jvm.additional=-XX:+DebugNonSafepoints</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Disable logging JMX endpoint.</span></span>
<span class="line"><span>dbms.jvm.additional=-Dlog4j2.disable.jmx=true</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Limit JVM metaspace and code cache to allow garbage collection. Used by cypher for code generation and may grow indefinitely unless constrained.</span></span>
<span class="line"><span># Useful for memory constrained environments</span></span>
<span class="line"><span>#dbms.jvm.additional=-XX:MaxMetaspaceSize=1024m</span></span>
<span class="line"><span>#dbms.jvm.additional=-XX:ReservedCodeCacheSize=512m</span></span>
<span class="line"><span></span></span>
<span class="line"><span>#********************************************************************</span></span>
<span class="line"><span># Wrapper Windows NT/2000/XP Service Properties</span></span>
<span class="line"><span>#********************************************************************</span></span>
<span class="line"><span># WARNING - Do not modify any of these properties when an application</span></span>
<span class="line"><span>#  using this configuration file has been installed as a service.</span></span>
<span class="line"><span>#  Please uninstall the service before modifying this section.  The</span></span>
<span class="line"><span>#  service can then be reinstalled.</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Name of the service</span></span>
<span class="line"><span>dbms.windows_service_name=neo4j</span></span>
<span class="line"><span></span></span>
<span class="line"><span>#********************************************************************</span></span>
<span class="line"><span># Other Neo4j system properties</span></span>
<span class="line"><span>#********************************************************************</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h1 id="chat" tabindex="-1"><a class="header-anchor" href="#chat"><span>chat</span></a></h1><h2 id="skdman-如何切换-jdk-版本到-jdk11" tabindex="-1"><a class="header-anchor" href="#skdman-如何切换-jdk-版本到-jdk11"><span>skdman 如何切换 jdk 版本到 jdk11</span></a></h2><p>在使用 <code>sdkman</code> 切换 JDK 版本时，你可以通过以下步骤将 JDK 版本切换到 JDK 11：</p><p>sdkman 一来 zip</p><div class="language-bash line-numbers-mode" data-highlighter="shiki" data-ext="bash" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">sudo</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> apt</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> install</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> zip</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><ol><li><p><strong>安装 SDKMAN:</strong></p><p>如果你还没有安装 <code>sdkman</code>，可以使用以下命令进行安装：</p><div class="language-bash line-numbers-mode" data-highlighter="shiki" data-ext="bash" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">curl</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;"> -s</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> &quot;https://get.sdkman.io&quot;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> | </span><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">bash</span></span>
<span class="line"><span style="--shiki-light:#0184BC;--shiki-dark:#56B6C2;">source</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> &quot;</span><span style="--shiki-light:#E45649;--shiki-dark:#E06C75;">$HOME</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">/.sdkman/bin/sdkman-init.sh&quot;</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div></div></div><p>或者使用 <code>wget</code> 安装：</p><div class="language-bash line-numbers-mode" data-highlighter="shiki" data-ext="bash" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">wget</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;"> -q</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;"> -O</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> -</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> &quot;https://get.sdkman.io&quot;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> | </span><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">bash</span></span>
<span class="line"><span style="--shiki-light:#0184BC;--shiki-dark:#56B6C2;">source</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> &quot;</span><span style="--shiki-light:#E45649;--shiki-dark:#E06C75;">$HOME</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">/.sdkman/bin/sdkman-init.sh&quot;</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div></div></div></li><li><p><strong>安装 JDK 11:</strong></p><p>使用以下命令安装 JDK 11：</p><div class="language-bash line-numbers-mode" data-highlighter="shiki" data-ext="bash" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">sdk</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> install</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> java</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> 11.0.12-zulu</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><p>这里使用了 Zulu JDK 11，你也可以选择其他提供的 JDK 版本，例如 AdoptOpenJDK 等。</p></li><li><p><strong>切换 JDK 版本:</strong></p><p>安装完成后，你可以使用以下命令切换 JDK 版本：</p><div class="language-bash line-numbers-mode" data-highlighter="shiki" data-ext="bash" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">sdk</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> use</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> java</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> 11.0.12-zulu</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><p>将上述命令中的版本号替换为你安装的 JDK 版本。</p></li><li><p><strong>验证切换:</strong></p><p>确保切换成功，可以使用以下命令查看当前使用的 JDK 版本：</p><div class="language-bash line-numbers-mode" data-highlighter="shiki" data-ext="bash" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">java</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;"> -version</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><p>应该输出 JDK 11 的版本信息。</p></li></ol><p>通过这些步骤，你就可以使用 <code>sdkman</code> 轻松地安装和切换不同版本的 JDK。</p><p>如果你需要切换回其他 JDK 版本，可以重复上述步骤，选择相应的版本进行安装和切换。</p><h2 id="安装" tabindex="-1"><a class="header-anchor" href="#安装"><span>安装</span></a></h2><p>要在Windows Subsystem for Linux (WSL) 上安装Neo4j，您可以按照以下步骤进行操作：</p><ol start="5"><li><p><strong>安装Java:</strong></p><ul><li>在WSL终端中运行以下命令安装Java：<div class="language-bash line-numbers-mode" data-highlighter="shiki" data-ext="bash" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">sudo</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> apt</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> install</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> default-jre</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;"> -y</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div></li></ul></li><li><p><strong>下载并安装Neo4j:</strong></p><ul><li>在WSL终端中，使用wget或浏览器下载Neo4j Community Edition的tarball文件。可以在 <a href="https://neo4j.com/download/" target="_blank" rel="noopener noreferrer">Neo4j 下载页面</a> 找到最新的版本。<div class="language-bash line-numbers-mode" data-highlighter="shiki" data-ext="bash" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">wget</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div></li><li>解压tarball文件，并将Neo4j移动到适当的位置。<div class="language-bash line-numbers-mode" data-highlighter="shiki" data-ext="bash" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">tar</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;"> -xf</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> </span></span>
<span class="line"><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">sudo</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> mv</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">  /opt/</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div></div></div></li></ul></li><li><p><strong>启动Neo4j:</strong></p><ul><li>进入Neo4j目录，并运行启动命令：<div class="language-bash line-numbers-mode" data-highlighter="shiki" data-ext="bash" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#0184BC;--shiki-dark:#56B6C2;">cd</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> /opt/</span></span>
<span class="line"><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">bin/neo4j</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> start</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div></div></div></li></ul></li><li><p><strong>访问Neo4j浏览器:</strong></p><ul><li>打开Web浏览器，访问 <a href="http://localhost:7474/" target="_blank" rel="noopener noreferrer">http://localhost:7474</a>。</li><li>使用默认用户名 &quot;neo4j&quot; 和密码 &quot;neo4j&quot; 登录。</li></ul></li></ol><p>现在，您应该能够在WSL上成功安装和运行Neo4j数据库。请注意，上述步骤可能会因Neo4j版本的不同而有所变化，因此请参考Neo4j官方文档以获取详细的安装说明。</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>// 创建应用节点  </span></span>
<span class="line"><span>CREATE (appA:Application {name: &#39;应用A&#39;})  </span></span>
<span class="line"><span>CREATE (appB:Application {name: &#39;应用B&#39;})  </span></span>
<span class="line"><span>  </span></span>
<span class="line"><span>// 创建方法节点  </span></span>
<span class="line"><span>CREATE (methodA:Method {name: &#39;methodA&#39;, app: appA})  </span></span>
<span class="line"><span>CREATE (methodB:Method {name: &#39;methodB&#39;, app: appB})  </span></span>
<span class="line"><span>  </span></span>
<span class="line"><span>// 创建调用关系  </span></span>
<span class="line"><span>CREATE (methodA)-[:CALLS]-&gt;(methodB)</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h1 id="参考资料" tabindex="-1"><a class="header-anchor" href="#参考资料"><span>参考资料</span></a></h1><p><a href="https://blog.csdn.net/weixin_42584156/article/details/122786519" target="_blank" rel="noopener noreferrer">【数据库】linux安装neo4j教程（neo4j 4.x）</a></p>`,90)]))}const t=n(l,[["render",p]]),v=JSON.parse('{"path":"/posts/SQL/2018-01-08-neo4j-02-windows10-install-WSL.html","title":"Neo4j-02-图数据库 neo4j install on windows10 WSL 安装笔记 sdkman install jdk11 neo4j 配置详解 neo4j.conf","lang":"zh-CN","frontmatter":{"title":"Neo4j-02-图数据库 neo4j install on windows10 WSL 安装笔记 sdkman install jdk11 neo4j 配置详解 neo4j.conf","date":"2018-01-08T00:00:00.000Z","categories":["SQL"],"tags":["nosql","neo4j"],"published":true,"description":"一.配置jdk neo4j 4.x版本依赖jdk11，需要安装jdk11才能正常启动（安装高版本或低版本jdk都不行） 1）执行 uname -a 看下系统架构 2）根据系统架构下载对应安装包 https://www.oracle.com/java/technologies/javase/jdk11-archive-downloads.html 系统架...","head":[["meta",{"property":"og:url","content":"https://houbb.github.io/blog-dba/posts/SQL/2018-01-08-neo4j-02-windows10-install-WSL.html"}],["meta",{"property":"og:site_name","content":"老马啸西风"}],["meta",{"property":"og:title","content":"Neo4j-02-图数据库 neo4j install on windows10 WSL 安装笔记 sdkman install jdk11 neo4j 配置详解 neo4j.conf"}],["meta",{"property":"og:description","content":"一.配置jdk neo4j 4.x版本依赖jdk11，需要安装jdk11才能正常启动（安装高版本或低版本jdk都不行） 1）执行 uname -a 看下系统架构 2）根据系统架构下载对应安装包 https://www.oracle.com/java/technologies/javase/jdk11-archive-downloads.html 系统架..."}],["meta",{"property":"og:type","content":"article"}],["meta",{"property":"og:image","content":"https://img-blog.csdnimg.cn/8e98da9450de4180bdedbeecb84e3522.png?x-oss-process=image/watermark,type_d3F5LXplbmhlaQ,shadow_50,text_Q1NETiBA5Zyo5aKZ6KeS6Lmy552A55S75ZyI5ZyI,size_20,color_FFFFFF,t_70,g_se,x_16"}],["meta",{"property":"og:locale","content":"zh-CN"}],["meta",{"property":"og:updated_time","content":"2025-08-22T03:54:17.000Z"}],["meta",{"property":"article:tag","content":"nosql"}],["meta",{"property":"article:tag","content":"neo4j"}],["meta",{"property":"article:published_time","content":"2018-01-08T00:00:00.000Z"}],["meta",{"property":"article:modified_time","content":"2025-08-22T03:54:17.000Z"}],["script",{"type":"application/ld+json"},"{\\"@context\\":\\"https://schema.org\\",\\"@type\\":\\"Article\\",\\"headline\\":\\"Neo4j-02-图数据库 neo4j install on windows10 WSL 安装笔记 sdkman install jdk11 neo4j 配置详解 neo4j.conf\\",\\"image\\":[\\"https://img-blog.csdnimg.cn/8e98da9450de4180bdedbeecb84e3522.png?x-oss-process=image/watermark,type_d3F5LXplbmhlaQ,shadow_50,text_Q1NETiBA5Zyo5aKZ6KeS6Lmy552A55S75ZyI5ZyI,size_20,color_FFFFFF,t_70,g_se,x_16\\"],\\"datePublished\\":\\"2018-01-08T00:00:00.000Z\\",\\"dateModified\\":\\"2025-08-22T03:54:17.000Z\\",\\"author\\":[{\\"@type\\":\\"Person\\",\\"name\\":\\"老马啸西风\\",\\"url\\":\\"https://houbb.github.io\\"}]}"]]},"git":{"createdTime":1755834857000,"updatedTime":1755834857000,"contributors":[{"name":"binbin.hou","username":"","email":"binbin.hou@huifu.com","commits":1}]},"readingTime":{"minutes":21.18,"words":6353},"filePathRelative":"posts/SQL/2018-01-08-neo4j-02-windows10-install-WSL.md","localizedDate":"2018年1月8日","excerpt":"\\n<p>neo4j 4.x版本依赖jdk11，需要安装jdk11才能正常启动（安装高版本或低版本jdk都不行）</p>\\n<p>1）执行 <code>uname -a</code> 看下系统架构</p>\\n<div class=\\"language- line-numbers-mode\\" data-highlighter=\\"shiki\\" data-ext=\\"\\" style=\\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34\\"><pre class=\\"shiki shiki-themes one-light one-dark-pro vp-code\\"><code><span class=\\"line\\"><span>$ uname -a</span></span>\\n<span class=\\"line\\"><span>Linux d 5.15.133.1-microsoft-standard-WSL2 #1 SMP Thu Oct 5 21:02:42 UTC 2023 x86_64 x86_64 x86_64 GNU/Linux</span></span></code></pre>\\n<div class=\\"line-numbers\\" aria-hidden=\\"true\\" style=\\"counter-reset:line-number 0\\"><div class=\\"line-number\\"></div><div class=\\"line-number\\"></div></div></div>","autoDesc":true}');export{t as comp,v as data};
