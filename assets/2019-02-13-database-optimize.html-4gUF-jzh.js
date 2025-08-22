import{_ as n}from"./plugin-vue_export-helper-DlAUqK2U.js";import{c as a,a as i,o as p}from"./app-CV_XYzD-.js";const e={};function l(d,s){return p(),a("div",null,s[0]||(s[0]=[i(`<h1 id="数据库优化" tabindex="-1"><a class="header-anchor" href="#数据库优化"><span>数据库优化</span></a></h1><p>在进行MySQL的优化之前，必须要了解的就是MySQL的查询过程，很多查询优化工作实际上就是遵循一些原则，让MySQL的优化器能够按照预想的合理方式运行而已。</p><figure><img src="https://mmbiz.qpic.cn/mmbiz_jpg/tibrg3AoIJTsngKicZ7eV3HnXoYovibkyMrty3z4dkkHApOVBc3pT23VaQAWD3aeur1RSIOPILe3YPrN8KoxYGdFQ/640?wx_fmt=jpeg&amp;tp=webp&amp;wxfrom=5&amp;wx_lazy=1&amp;wx_co=1" alt="mysql引擎" tabindex="0" loading="lazy"><figcaption>mysql引擎</figcaption></figure><p>ps: mysql-8 之后应该就把缓存这一部分去掉了。</p><h1 id="一、优化的哲学" tabindex="-1"><a class="header-anchor" href="#一、优化的哲学"><span>一、优化的哲学</span></a></h1><h2 id="_1、优化可能带来的问题" tabindex="-1"><a class="header-anchor" href="#_1、优化可能带来的问题"><span>1、优化可能带来的问题？</span></a></h2><p>优化不总是对一个单纯的环境进行，还很可能是一个复杂的已投产的系统；</p><p>优化手段本来就有很大的风险，只不过你没能力意识到和预见到；</p><p>任何的技术可以解决一个问题，但必然存在带来一个问题的风险；</p><p>对于优化来说解决问题而带来的问题，控制在可接受的范围内才是有成果；</p><p>保持现状或出现更差的情况都是失败！</p><h2 id="_2、优化的需求" tabindex="-1"><a class="header-anchor" href="#_2、优化的需求"><span>2、优化的需求？</span></a></h2><p>稳定性和业务可持续性，通常比性能更重要；</p><p>优化不可避免涉及到变更，变更就有风险；</p><p>优化使性能变好，维持和变差是等概率事件；</p><p>切记优化，应该是各部门协同，共同参与的工作，任何单一部门都不能对数据库进行优化！</p><p>所以优化工作，是由业务需要驱使的！</p><h2 id="_3、优化由谁参与" tabindex="-1"><a class="header-anchor" href="#_3、优化由谁参与"><span>3、优化由谁参与？</span></a></h2><p>在进行数据库优化时，应由数据库管理员、业务部门代表、应用程序架构师、应用程序设计人员、应用程序开发人员、硬件及系统管理员、存储管理员等，业务相关人员共同参与。</p><h1 id="二、优化思路" tabindex="-1"><a class="header-anchor" href="#二、优化思路"><span>二、优化思路</span></a></h1><h2 id="_1、优化什么" tabindex="-1"><a class="header-anchor" href="#_1、优化什么"><span>1、优化什么？</span></a></h2><p>在数据库优化上有两个主要方面：即安全与性能。</p><p>安全-&gt;数据可持续性；</p><p>性能-&gt;数据的高性能访问。</p><h2 id="_2、优化的范围有哪些" tabindex="-1"><a class="header-anchor" href="#_2、优化的范围有哪些"><span>2、优化的范围有哪些？</span></a></h2><h3 id="存储、主机和操作系统方面" tabindex="-1"><a class="header-anchor" href="#存储、主机和操作系统方面"><span>存储、主机和操作系统方面：</span></a></h3><p>主机架构稳定性；</p><p>I/O规划及配置；</p><p>Swap交换分区；</p><p>OS内核参数和网络问题。</p><h3 id="应用程序方面" tabindex="-1"><a class="header-anchor" href="#应用程序方面"><span>应用程序方面：</span></a></h3><p>应用程序稳定性；</p><p>SQL语句性能；</p><p>串行访问资源；</p><p>性能欠佳会话管理；</p><p>这个应用适不适合用MySQL。</p><h3 id="数据库优化方面" tabindex="-1"><a class="header-anchor" href="#数据库优化方面"><span>数据库优化方面：</span></a></h3><p>内存；</p><p>数据库结构（物理&amp;逻辑）；</p><p>实例配置。</p><p>说明：不管是设计系统、定位问题还是优化，都可以按照这个顺序执行。</p><h2 id="_3、优化维度" tabindex="-1"><a class="header-anchor" href="#_3、优化维度"><span>3、优化维度？</span></a></h2><p>数据库优化维度有四个：</p><p>硬件、系统配置、数据库表结构、SQL及索引。</p><p>优化选择：</p><p>优化成本：硬件&gt;系统配置&gt;数据库表结构&gt;SQL及索引。</p><p>优化效果：硬件30；show index from table；</p><p>3）通过执行计划判断，索引问题（有没有、合不合理）或者语句本身问题；</p><p>4）show status like &#39;%lock%&#39;; # 查询锁状态</p><p>kill SESSION_ID; # 杀掉有问题的session。</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span></span></span>
<span class="line"><span>常规调优思路：针对业务周期性的卡顿，例如在每天10-11点业务特别慢，但是还能够使用，过了这段时间就好了。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>1）查看slowlog，分析slowlog，分析出查询慢的语句；</span></span>
<span class="line"><span></span></span>
<span class="line"><span>2）按照一定优先级，一个一个排查所有慢语句；</span></span>
<span class="line"><span></span></span>
<span class="line"><span>3）分析top SQL，进行explain调试，查看语句执行时间；</span></span>
<span class="line"><span></span></span>
<span class="line"><span>4）调整索引或语句本身。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>## 3、系统层面？</span></span>
<span class="line"><span></span></span>
<span class="line"><span>### Cpu方面：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>vmstat、sar top、htop、nmon、mpstat；</span></span>
<span class="line"><span></span></span>
<span class="line"><span>### 内存：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>free、ps-aux；</span></span>
<span class="line"><span></span></span>
<span class="line"><span>### IO设备（磁盘、网络）：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>iostat、ss、netstat、iptraf、iftop、lsof；</span></span>
<span class="line"><span></span></span>
<span class="line"><span>### vmstat 命令说明：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>1）Procs：r显示有多少进程正在等待CPU时间。b显示处于不可中断的休眠的进程数量。在等待I/O。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>2）Memory：swpd显示被交换到磁盘的数据块的数量。未被使用的数据块，用户缓冲数据块，用于操作系统的数据块的数量。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>3）Swap：操作系统每秒从磁盘上交换到内存和从内存交换到磁盘的数据块的数量。s1和s0最好是0。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>4）Io：每秒从设备中读入b1的写入到设备b0的数据块的数量。反映了磁盘I/O。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>5）System：显示了每秒发生中断的数量（in）和上下文交换（cs）的数量。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>6）Cpu：显示用于运行用户代码，系统代码，空闲，等待I/O的Cpu时间。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>### iostat命令说明：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>实例命令：iostat -dk 1 5</span></span>
<span class="line"><span></span></span>
<span class="line"><span>　　　　   iostat -d -k -x 5 （查看设备使用率（%util）和响应时间（await））</span></span>
<span class="line"><span></span></span>
<span class="line"><span>1）tps：该设备每秒的传输次数。“一次传输”意思是“一次I/O请求”。多个逻辑请求可能会被合并为“一次I/O请求”。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>2）iops ：硬件出厂的时候，厂家定义的一个每秒最大的IO次数</span></span>
<span class="line"><span></span></span>
<span class="line"><span>3）&quot;一次传输&quot;请求的大小是未知的。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>4）kB_read/s：每秒从设备（drive expressed）读取的数据量；</span></span>
<span class="line"><span></span></span>
<span class="line"><span>5）KB_wrtn/s：每秒向设备（drive expressed）写入的数据量；</span></span>
<span class="line"><span></span></span>
<span class="line"><span>6）kB_read：读取的总数据量；</span></span>
<span class="line"><span></span></span>
<span class="line"><span>7）kB_wrtn：写入的总数量数据量；这些单位都为Kilobytes。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>## 4、系统层面问题解决办法？</span></span>
<span class="line"><span></span></span>
<span class="line"><span>你认为到底负载高好，还是低好呢？在实际的生产中，一般认为Cpu只要不超过90%都没什么问题。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>当然不排除下面这些特殊情况：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>### Cpu负载高，IO负载低：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>1）内存不够；</span></span>
<span class="line"><span></span></span>
<span class="line"><span>2）磁盘性能差；</span></span>
<span class="line"><span></span></span>
<span class="line"><span>3）SQL问题---&gt;去数据库层，进一步排查SQL 问题；</span></span>
<span class="line"><span></span></span>
<span class="line"><span>4）IO出问题了（磁盘到临界了、raid设计不好、raid降级、锁、在单位时间内tps过高）；</span></span>
<span class="line"><span></span></span>
<span class="line"><span>5）tps过高：大量的小数据IO、大量的全表扫描。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>### IO负载高，Cpu负载低：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>1）大量小的IO写操作：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>autocommit，产生大量小IO；IO/PS，磁盘的一个定值，硬件出厂的时候，厂家定义的一个每秒最大的IO次数。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>2）大量大的IO 写操作：SQL问题的几率比较大</span></span>
<span class="line"><span></span></span>
<span class="line"><span>IO和cpu负载都很高：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>硬件不够了或SQL存在问题。</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 四、基础优化</span></span>
<span class="line"><span></span></span>
<span class="line"><span>## 1、优化思路？</span></span>
<span class="line"><span></span></span>
<span class="line"><span>定位问题点吮吸：硬件--&gt;系统--&gt;应用--&gt;数据库--&gt;架构（高可用、读写分离、分库分表）。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>处理方向：明确优化目标、性能和安全的折中、防患未然。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>## 2、硬件优化？</span></span>
<span class="line"><span></span></span>
<span class="line"><span>### 主机方面：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>根据数据库类型，主机CPU选择、内存容量选择、磁盘选择：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>1）平衡内存和磁盘资源；</span></span>
<span class="line"><span></span></span>
<span class="line"><span>2）随机的I/O和顺序的I/O；</span></span>
<span class="line"><span></span></span>
<span class="line"><span>3）主机 RAID卡的BBU（Battery Backup Unit）关闭。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>### CPU的选择：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>CPU的两个关键因素：核数、主频</span></span>
<span class="line"><span></span></span>
<span class="line"><span>根据不同的业务类型进行选择：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>1）CPU密集型：计算比较多，OLTP - 主频很高的cpu、核数还要多</span></span>
<span class="line"><span></span></span>
<span class="line"><span>2）IO密集型：查询比较，OLAP - 核数要多，主频不一定高的</span></span>
<span class="line"><span></span></span>
<span class="line"><span>### 内存的选择：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>OLAP类型数据库，需要更多内存，和数据获取量级有关。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>OLTP类型数据一般内存是Cpu核心数量的2倍到4倍，没有最佳实践。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>### 存储方面：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>1）根据存储数据种类的不同，选择不同的存储设备；</span></span>
<span class="line"><span></span></span>
<span class="line"><span>2）配置合理的RAID级别（raid5、raid10、热备盘）；</span></span>
<span class="line"><span></span></span>
<span class="line"><span>3）对与操作系统来讲，不需要太特殊的选择，最好做好冗余（raid1）（ssd、sas、sata）。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>4）raid卡：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>主机raid卡选择：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>实现操作系统磁盘的冗余（raid1）；</span></span>
<span class="line"><span></span></span>
<span class="line"><span>平衡内存和磁盘资源；</span></span>
<span class="line"><span></span></span>
<span class="line"><span>随机的I/O和顺序的I/O；</span></span>
<span class="line"><span></span></span>
<span class="line"><span>主机raid卡的BBU（Battery Backup Unit）要关闭。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>### 网络设备方面：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>使用流量支持更高的网络设备（交换机、路由器、网线、网卡、HBA卡）</span></span>
<span class="line"><span></span></span>
<span class="line"><span>注意：以上这些规划应该在初始设计系统时就应该考虑好。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>## 3、服务器硬件优化？</span></span>
<span class="line"><span></span></span>
<span class="line"><span>1）物理状态灯</span></span>
<span class="line"><span></span></span>
<span class="line"><span>2）自带管理设备：远程控制卡（FENCE设备：ipmi ilo idarc）、开关机、硬件监控。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>3）第三方的监控软件、设备（snmp、agent）对物理设施进行监控。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>4）存储设备：自带的监控平台。EMC2（hp收购了）、 日立（hds）、IBM低端OEM hds、高端存储是自己技术，华为存储。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>## 4、系统优化？</span></span>
<span class="line"><span></span></span>
<span class="line"><span>### Cpu：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>基本不需要调整，在硬件选择方面下功夫即可。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>### 内存：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>基本不需要调整，在硬件选择方面下功夫即可。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>### SWAP：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>MySQL尽量避免使用swap。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>阿里云的服务器中默认swap为0。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>### IO ：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>raid、no lvm、ext4或xfs、ssd、IO调度策略。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>### Swap调整(不使用swap分区)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>/proc/sys/vm/swappiness的内容改成0（临时），/etc/sysctl. conf上添加vm.swappiness=0（永久）</span></span>
<span class="line"><span></span></span>
<span class="line"><span>这个参数决定了Linux是倾向于使用swap，还是倾向于释放文件系统cache。在内存紧张的情况下，数值越低越倾向于释放文件系统cache。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>当然，这个参数只能减少使用swap的概率，并不能避免Linux使用swap。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>修改MySQL的配置参数innodb_flush_ method，开启O_DIRECT模式：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>这种情况下，InnoDB的buffer pool会直接绕过文件系统cache来访问磁盘，但是redo log依旧会使用文件系统cache。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>值得注意的是，Redo log是覆写模式的，即使使用了文件系统的cache，也不会占用太多。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>### IO调度策略：</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>#echo deadline&gt;/sys/block/sda/queue/scheduler 临时修改为deadline</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span></span></span>
<span class="line"><span>### 永久修改</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div></div></div><p>vi /boot/grub/grub.conf</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span></span></span>
<span class="line"><span>更改到如下内容:</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div></div></div><p>kernel /boot/vmlinuz-2.6.18-8.el5 ro root=LABEL=/ elevator=deadline rhgb quiet</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span></span></span>
<span class="line"><span>## 5、系统参数调整？</span></span>
<span class="line"><span></span></span>
<span class="line"><span>### Linux系统内核参数优化：</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>vim/etc/sysctl.conf</p><p>net.ipv4.ip_local_port_range = 1024 65535：# 用户端口范围</p><p>net.ipv4.tcp_max_syn_backlog = 4096</p><p>net.ipv4.tcp_fin_timeout = 30</p><p>fs.file-max=65535：# 系统最大文件句柄，控制的是能打开文件最大数量</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span></span></span>
<span class="line"><span>### 用户限制参数（MySQL可以不设置以下配置）：</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div></div></div><p>vim/etc/security/limits.conf</p><ul><li><p>soft nproc 65535</p></li><li><p>hard nproc 65535</p></li><li><p>soft nofile 65535</p></li><li><p>hard nofile 65535</p></li></ul><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span></span></span>
<span class="line"><span>## 6、应用优化？</span></span>
<span class="line"><span></span></span>
<span class="line"><span>业务应用和数据库应用独立；</span></span>
<span class="line"><span></span></span>
<span class="line"><span>防火墙：iptables、selinux等其他无用服务（关闭）：</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>chkconfig --level 23456 acpid off</p><pre><code>chkconfig --level 23456 anacron off

chkconfig --level 23456 autofs off

chkconfig --level 23456 avahi-daemon off

chkconfig --level 23456 bluetooth off

chkconfig --level 23456 cups off

chkconfig --level 23456 firstboot off

chkconfig --level 23456 haldaemon off

chkconfig --level 23456 hplip off

chkconfig --level 23456 ip6tables off

chkconfig --level 23456 iptables  off

chkconfig --level 23456 isdn off

chkconfig --level 23456 pcscd off

chkconfig --level 23456 sendmail  off

chkconfig --level 23456 yum-updatesd  off
</code></pre><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span></span></span>
<span class="line"><span>安装图形界面的服务器不要启动图形界面runlevel 3。 </span></span>
<span class="line"><span></span></span>
<span class="line"><span>另外，思考将来我们的业务是否真的需要MySQL，还是使用其他种类的数据库。用数据库的最高境界就是不用数据库。</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 五、数据库优化</span></span>
<span class="line"><span></span></span>
<span class="line"><span>SQL优化方向：执行计划、索引、SQL改写。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>架构优化方向：高可用架构、高性能架构、分库分表。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>## 1、数据库参数优化？</span></span>
<span class="line"><span></span></span>
<span class="line"><span>### 实例整体（高级优化，扩展）：</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>thread_concurrency：# 并发线程数量个数</p><p>sort_buffer_size：# 排序缓存</p><p>read_buffer_size：# 顺序读取缓存</p><p>read_rnd_buffer_size：# 随机读取缓存</p><p>key_buffer_size：# 索引缓存</p><p>thread_cache_size：# (1G—&gt;8, 2G—&gt;16, 3G—&gt;32, &gt;3G—&gt;64)</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span></span></span>
<span class="line"><span>### 连接层（基础优化）</span></span>
<span class="line"><span></span></span>
<span class="line"><span>设置合理的连接客户和连接方式：</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>max_connections # 最大连接数，看交易笔数设置</p><p>max_connect_errors # 最大错误连接数，能大则大</p><p>connect_timeout # 连接超时</p><p>max_user_connections # 最大用户连接数</p><p>skip-name-resolve # 跳过域名解析</p><p>wait_timeout # 等待超时</p><p>back_log # 可以在堆栈中的连接数量</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span></span></span>
<span class="line"><span>### SQL层（基础优化）</span></span>
<span class="line"><span></span></span>
<span class="line"><span>query_cache_size： 查询缓存  &gt;&gt;&gt;  OLAP类型数据库,需要重点加大此内存缓存，但是一般不会超过GB。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>对于经常被修改的数据，缓存会立马失效。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>我们可以实用内存数据库（redis、memecache），替代他的功能。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>## 存储引擎层（innodb基础优化参数）？</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>default-storage-engine</p><p>innodb_buffer_pool_size # 没有固定大小，50%测试值，看看情况再微调。但是尽量设置不要超过物理内存70%</p><p>innodb_file_per_table=(1,0)</p><p>innodb_flush_log_at_trx_commit=(0,1,2) # 1是最安全的，0是性能最高，2折中</p><p>binlog_sync</p><p>Innodb_flush_method=(O_DIRECT, fdatasync)</p><p>innodb_log_buffer_size # 100M以下</p><p>innodb_log_file_size # 100M 以下</p><p>innodb_log_files_in_group # 5个成员以下,一般2-3个够用（iblogfile0-N）</p><p>innodb_max_dirty_pages_pct # 达到百分之75的时候刷写 内存脏页到磁盘。</p><p>log_bin</p><p>max_binlog_cache_size # 可以不设置</p><p>max_binlog_size # 可以不设置</p><p>innodb_additional_mem_pool_size #小于2G内存的机器，推荐值是20M。32G内存以上100M</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span></span></span>
<span class="line"><span># 个人启发</span></span>
<span class="line"><span></span></span>
<span class="line"><span>本文的思路比较清晰，眼界相对比较高。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>分的点比较细致，也便于以后拓展</span></span>
<span class="line"><span></span></span>
<span class="line"><span>没有拘泥于比如索引之类的，需要对整个项目的运行有一定程度的理解。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>## 大纲与实践 </span></span>
<span class="line"><span></span></span>
<span class="line"><span>这一篇只能算是大纲，实际开发中主要还是 SQL 和表结构的优化。</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 参考资料 </span></span>
<span class="line"><span></span></span>
<span class="line"><span>[大牛是怎么思考设计SQL优化方案的？](https://mp.weixin.qq.com/s/qx3JYyXJO51C2rOBi1xZ9g)</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`,99)]))}const r=n(e,[["render",l]]),t=JSON.parse('{"path":"/posts/database/2019-02-13-database-optimize.html","title":"数据库优化","lang":"zh-CN","frontmatter":{"title":"数据库优化","date":"2019-02-13T00:00:00.000Z","categories":["Database"],"tags":["database","optimize","sh"],"published":true,"excerpt":"数据库优化","description":"数据库优化 在进行MySQL的优化之前，必须要了解的就是MySQL的查询过程，很多查询优化工作实际上就是遵循一些原则，让MySQL的优化器能够按照预想的合理方式运行而已。 mysql引擎mysql引擎 ps: mysql-8 之后应该就把缓存这一部分去掉了。 一、优化的哲学 1、优化可能带来的问题？ 优化不总是对一个单纯的环境进行，还很可能是一个复杂的...","head":[["meta",{"property":"og:url","content":"https://houbb.github.io/blog-dba/posts/database/2019-02-13-database-optimize.html"}],["meta",{"property":"og:site_name","content":"老马啸西风"}],["meta",{"property":"og:title","content":"数据库优化"}],["meta",{"property":"og:description","content":"数据库优化 在进行MySQL的优化之前，必须要了解的就是MySQL的查询过程，很多查询优化工作实际上就是遵循一些原则，让MySQL的优化器能够按照预想的合理方式运行而已。 mysql引擎mysql引擎 ps: mysql-8 之后应该就把缓存这一部分去掉了。 一、优化的哲学 1、优化可能带来的问题？ 优化不总是对一个单纯的环境进行，还很可能是一个复杂的..."}],["meta",{"property":"og:type","content":"article"}],["meta",{"property":"og:image","content":"https://mmbiz.qpic.cn/mmbiz_jpg/tibrg3AoIJTsngKicZ7eV3HnXoYovibkyMrty3z4dkkHApOVBc3pT23VaQAWD3aeur1RSIOPILe3YPrN8KoxYGdFQ/640?wx_fmt=jpeg&tp=webp&wxfrom=5&wx_lazy=1&wx_co=1"}],["meta",{"property":"og:locale","content":"zh-CN"}],["meta",{"property":"og:updated_time","content":"2025-08-22T03:54:17.000Z"}],["meta",{"property":"article:tag","content":"database"}],["meta",{"property":"article:tag","content":"optimize"}],["meta",{"property":"article:tag","content":"sh"}],["meta",{"property":"article:published_time","content":"2019-02-13T00:00:00.000Z"}],["meta",{"property":"article:modified_time","content":"2025-08-22T03:54:17.000Z"}],["script",{"type":"application/ld+json"},"{\\"@context\\":\\"https://schema.org\\",\\"@type\\":\\"Article\\",\\"headline\\":\\"数据库优化\\",\\"image\\":[\\"https://mmbiz.qpic.cn/mmbiz_jpg/tibrg3AoIJTsngKicZ7eV3HnXoYovibkyMrty3z4dkkHApOVBc3pT23VaQAWD3aeur1RSIOPILe3YPrN8KoxYGdFQ/640?wx_fmt=jpeg&tp=webp&wxfrom=5&wx_lazy=1&wx_co=1\\"],\\"datePublished\\":\\"2019-02-13T00:00:00.000Z\\",\\"dateModified\\":\\"2025-08-22T03:54:17.000Z\\",\\"author\\":[{\\"@type\\":\\"Person\\",\\"name\\":\\"老马啸西风\\",\\"url\\":\\"https://houbb.github.io\\"}]}"]]},"git":{"createdTime":1755834857000,"updatedTime":1755834857000,"contributors":[{"name":"binbin.hou","username":"","email":"binbin.hou@huifu.com","commits":1}]},"readingTime":{"minutes":11.6,"words":3479},"filePathRelative":"posts/database/2019-02-13-database-optimize.md","localizedDate":"2019年2月13日","autoDesc":true}');export{r as comp,t as data};
