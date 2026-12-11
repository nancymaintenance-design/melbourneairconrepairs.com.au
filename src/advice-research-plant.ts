import type { Text } from './content.ts';
import type { AdviceEditorialRevision, AdviceTechnicalSource } from './advice-research-types.ts';

type Row = readonly [Text,Text];
const revision=(slug:string,excerpt:Text,rows:readonly Row[],sources:readonly AdviceTechnicalSource[]):AdviceEditorialRevision=>({slug,excerpt,sections:rows.map(([heading,copy])=>({heading,copy})),sources});

const heatPump:AdviceTechnicalSource={
  label:['Mitsubishi Electric Australia · MEHP-iS-G07 reversible heat pump','三菱电机澳洲 · MEHP-iS-G07 可逆式热泵'],
  url:'https://www.mitsubishielectric.com.au/product/mehp-is-g07-heat-pump/',kind:'manufacturer',
  supports:['A model-specific example of reversible water heating and cooling equipment.','可逆式冷热水设备的机型资料示例。']
};
const defrost:AdviceTechnicalSource={
  label:['Mitsubishi Electric Australia · Sirius Sydney plant case study','三菱电机澳洲 · Sirius Sydney 机房案例'],
  url:'https://www.mitsubishielectric.com.au/industry-professional/case-study/sirius-sydney/',kind:'manufacturer',
  supports:['Illustrates model-dependent defrost and independent circuit control.','说明化霜与独立回路控制的具体应用，不能外推至所有机型。']
};
const heatForum:AdviceTechnicalSource={
  label:['Whirlpool · Hydronic heating operating discussion (2015)','Whirlpool · 水式供暖运行讨论（2015）'],
  url:'https://forums.whirlpool.net.au/thread/34l2m253',kind:'forum',
  supports:['A homeowner discussion about cycling and defrost; useful symptom context, not a commercial plant setting guide.','启停与化霜现象的用户讨论，供理解报修现象，不作为商用主机设定依据。']
};
const seal:AdviceTechnicalSource={
  label:['Grundfos · Shaft seal principles','格兰富 · 轴密封原理'],
  url:'https://www.grundfos.com/solutions/learn/research-and-insights/shaft-seal',kind:'manufacturer',
  supports:['Explains seal lubrication and matching the arrangement to operating conditions.','说明密封润滑及密封结构与工作条件的关系。']
};
const pumpForum:AdviceTechnicalSource={
  label:['Heating Help · Pump discharge lower than suction (2002)','Heating Help · 水泵进出口压力异常讨论（2002）'],
  url:'https://forum.heatinghelp.com/discussion/64225/pump-discharge-lower-than-suction',kind:'forum',
  supports:['A historical chilled-water discussion highlighting measurement location and competing explanations; not a confirmed diagnosis.','历史冷冻水讨论涉及测点与不同解释，不能当作已证实的故障结论。']
};
const bridgeForum:AdviceTechnicalSource={
  label:['Eng-Tips · Chilled-water decoupler discussion (2015)','Eng-Tips · 冷冻水解耦管讨论（2015）'],
  url:'https://www.eng-tips.com/threads/check-valve-in-chilled-water-decoupler-bridge.380499/',kind:'forum',
  supports:['Discussion of decoupling and low delta-T highlights system boundaries, not a site modification standard.','解耦与低温差的讨论提示先核对系统边界，不作为现场改造标准。']
};
const waterSystems:AdviceTechnicalSource={
  label:['Trane · Chilled-Water Systems, TRG-TRC016-EN (2021)','特灵 · 冷冻水系统技术资料 TRG-TRC016-EN（2021）'],
  url:'https://www.trane.com/content/dam/Trane/Commercial/global/north-america/en/documents/TRG-TRC016-EN_01292021.pdf',kind:'manufacturer',
  supports:['System arrangements, permitted chiller flow, staging and cooling contingency principles.','系统形式、主机允许流量、投切与备用供冷的原理参考。']
};
const deltaPaper:AdviceTechnicalSource={
  label:['Jangsten et al. · District cooling operational data, Energy (2020)','Jangsten 等 · 区域供冷运行数据研究，Energy（2020）'],
  url:'https://research.chalmers.se/en/publication/521437',kind:'paper',
  supports:['Institutional abstract discusses low delta-T across heat-exchanger-connected buildings; its measured values are not site targets.','机构摘要讨论经换热器连接的楼宇低温差，研究读数不作为本站项目目标值。']
};
const emis:AdviceTechnicalSource={
  label:['U.S. Department of Energy · EMIS capabilities','美国能源部 · 能源管理信息系统能力'],
  url:'https://www.energy.gov/cmei/femp/energy-management-information-system-capabilities',kind:'public',
  supports:['Differentiates trend analysis, fault detection, supervisory control and verification.','区分趋势分析、故障诊断、上层控制及验证用途。']
};
const fddPaper:AdviceTechnicalSource={
  label:['Matetić et al. · HVAC fault diagnosis review, Sensors (2023)','Matetić 等 · 暖通故障诊断综述，Sensors（2023）'],
  url:'https://www.mdpi.com/1424-8220/23/1/1',kind:'paper',
  supports:['Reviews data-driven methods and the limits of transferring diagnostic models between systems.','综述数据驱动方法及诊断模型在不同系统间迁移的局限。']
};
const omGuide:AdviceTechnicalSource={
  label:['U.S. Department of Energy · O&M Best Practices, Release 3.0 (2010)','美国能源部 · 运行维护实践指南 3.0（2010）'],
  url:'https://www.energy.gov/sites/default/files/2020/04/f74/omguide_complete_w-eo-disclaimer.pdf',kind:'public',
  supports:['A general framework for asset care and operating records; equipment manuals determine the actual tasks.','设备维护与运行记录的通用框架，具体项目仍按对应设备资料确定。']
};
const chillerIom:AdviceTechnicalSource={
  label:['Trane · Chiller IOM CG-SVX038B-EN (2019)','特灵 · 冷水机组运行维保手册 CG-SVX038B-EN（2019）'],
  url:'https://www.trane.com/content/dam/Trane/Commercial/global/products-systems/equipment/chillers/water-cooled/scroll-liquid/CG-SVX038B-EN_11132019.PDF',kind:'manufacturer',
  supports:['A specific chiller manual illustrates operating logs and model-based maintenance, not universal intervals.','具体机组手册中的运行记录与维保要求示例，不能套用为所有机型的周期。']
};
const commissioning:AdviceTechnicalSource={
  label:['Mills · Building commissioning research, Energy Efficiency (2011)','Mills · 建筑调试研究，Energy Efficiency（2011）'],
  url:'https://link.springer.com/article/10.1007/s12053-011-9116-8',kind:'paper',
  supports:['Systems-level commissioning and evidence quality; published savings are not a forecast for this site.','系统级调试与证据质量的研究，论文节能结果不作为本站项目预测。']
};
const replacement:AdviceTechnicalSource={
  label:['ATC · Assessing replacement of an older process chiller','ATC · 旧工艺冷水机组换新评估'],
  url:'https://app-therm.com/chiller-faqs/can-atc-replace-older-or-obsolete-chillers/',kind:'manufacturer',
  supports:['A process-chiller example of reviewing present load, fluid and interfaces rather than duplicating an obsolete model.','工艺冷水机组结合当前负荷、介质和接口选型的示例。']
};

export const plantArticleRevisions:readonly AdviceEditorialRevision[]=[
  revision('heat-pump-chiller-not-heating',
    ['We trace the heating request, water-side response and terminal delivery together. That separates a heat-source fault from a circulation or control problem before we plan repairs and verify recovery.','我们把采暖请求、水路响应和末端供热连起来核对，先区分热源、循环与控制问题，再安排维修和恢复验证。'],[
      [['First establish which water circuit should be heating','先明确应当供热的回路'],[
        'We start with the plant asset, its intended operating mode and the areas losing heat. A reversible unit may serve a heating hot water circuit, while domestic hot water or a condenser-water loop may belong to different equipment. We reconcile the available drawings with pipe labels and current operation rather than interpreting a warm or cold pipe in isolation. This establishes which source, pump and terminal units belong to the complaint. It also reveals whether a recent seasonal change or plant changeover altered the expected sequence.',
        '我们先确认机组编号、当前应运行的模式，以及哪些区域失去供暖。可逆式主机可能服务采暖热水回路，生活热水或冷却水则可能属于其他设备。我们将现有图纸与管路标识、实际运行对应，不凭某段管路的冷热判断系统用途。这一步能明确报修涉及的热源、水泵和末端，也能发现季节切换或主备投切后，原定控制顺序是否发生变化。'
      ]],
      [['We follow the demand through the controls','我们沿控制链核对采暖请求'],[
        'Our diagnosis compares the building demand, plant enable signal and unit controller status at the same time. A controller that has not accepted a heating request needs a different investigation from a running compressor with poor water-temperature recovery. We review schedules, permitted modes, relevant interlocks and the first recorded alarm with the facilities team. We retain the sequence of events before any authorised reset, so a later protective stop does not conceal the initiating condition. BMS graphics are checked against the equipment they represent.',
        '我们在同一时段对照楼宇采暖需求、主机启用信号和机组控制器状态。没有接收到采暖请求，与压缩机已运行但水温恢复不足，是两类不同排查方向。我们与设施团队核对时间表、允许模式、相关联锁及首条报警，在获准复位前保留事件顺序，避免后续保护停机掩盖最初原因。楼控画面上的状态，也会与实际机组对应核验。'
      ]],
      [['We compare heat production with water delivery','我们区分产热不足与输送不足'],[
        'At the plant we compare entering and leaving water temperatures with the available evidence of circulation and load. At an affected branch we review the valve response, water temperatures and terminal fan operation. If the plant produces suitable heating water but heat is lost before the occupied area, attention moves towards distribution or terminal equipment. A pump run indication alone does not establish useful flow. We use appropriate site measurements and the installed equipment information to interpret the whole path, without imposing a generic temperature or pressure target.',
        '机房侧，我们把进出水温度与循环、负荷证据放在一起分析；受影响支路则核对水阀响应、水温和末端风机。主机能提供适当热水，但使用区域仍得不到热量时，排查重点会转向输配或末端。泵的运行反馈不能单独证明有效流量。我们结合现场适用的测量和已装设备资料理解整条路径，不给不同系统套用同一个水温或压差目标。'
      ]],
      [['We relate defrost to the recovery period','我们结合恢复过程判断化霜影响'],[
        'For air-source plant, we place any recorded defrost event alongside outdoor conditions, water temperatures and circuit staging. A temporary change during defrost is assessed by its recovery and the specific unit sequence, not by treating every output dip as a failed compressor. Different models can manage their circuits differently. We distinguish an expected interruption from repeated lockout, excessive cycling or failure to restore heating. The history also helps us decide whether further observation under similar weather is more useful than replacing a component during an unrelated operating condition.',
        '对于风冷热泵，我们把化霜记录与室外条件、水温和回路投切放在同一时间轴上。化霜期间短时供热变化，要结合恢复情况及具体机组顺序判断，不能把每次能力下降都归为压缩机故障。不同机型对多个回路的管理方式也可能不同。我们区分正常中断、反复锁定、频繁启停和无法恢复供热，并据此决定是否需要在相似天气下继续观察，而不是在无关工况下贸然换件。'
      ]],
      [['The repair plan protects the operating building','维修方案兼顾楼宇持续使用'],[
        'Once the limiting condition is supported by evidence, we define the equipment, component or water-side work needed. The proposal identifies access, isolation, permitted control changes and the shutdown window. Where the building depends on the remaining plant, we agree how availability will be maintained and what would stop the planned work from proceeding. We also separate a confirmed repair from any further investigation that depends on dismantling or a particular load. This makes the quotation clearer and reduces the risk of an incomplete changeover.',
        '有证据支持故障位置后，我们明确需要处理的是机组部件、控制接口还是水路。方案会列出进场、隔离、允许的控制修改和停机窗口。楼宇仍依赖其他机组时，我们先约定怎样维持服务，以及哪些条件不满足就不能开始计划作业。同时把已确认维修，与必须拆检或特定负荷下才能继续的调查分开，使报价范围清楚，减少换机或维修做到一半才发现条件不足的情况。'
      ]],
      [['We prove recovery at the plant and the rooms','我们同时核验主机与使用区域'],[
        'After the agreed work, we follow a heating call through to the water-temperature response and the affected terminal units. We verify the relevant pump and valve behaviour, alarm status and any agreed standby transition. The handover records the operating conditions used, the work completed and any remaining restriction. If the original cold-weather or extended-runtime condition is unavailable, we identify that limit and arrange an appropriate trend review or return check. A clear local controller display is useful, but restoration in the occupied areas remains part of the agreed verification.',
        '作业后，我们沿采暖请求核验水温响应和受影响末端，复核相关水泵、水阀、报警状态，以及约定的备用投切。交付记录会说明测试工况、已完成工作和仍存在的限制。原先低温天气或长时间运行条件无法复现时，我们明确这一边界，并安排合适的趋势复核或回访。控制器显示正常只是核验的一部分，约定范围内的使用区域是否恢复供暖，同样需要确认。'
      ]]
    ],[heatPump,defrost,heatForum]),
  revision('pump-room',
    ['We investigate pump vibration, seal leakage and low differential pressure as related but distinct symptoms. Mechanical findings, measurement quality and circuit duty guide the repair and the checks after reinstatement.','我们把振动、密封漏水和低压差作为相互关联但不同的现象，结合机械状态、测量与回路工况安排维修及复机核验。'],[
      [['The circuit and measurement points come first','先把回路和测点对应清楚'],[
        'We establish whether the pump serves chilled water, heating hot water or condenser water, and identify its normal duty and standby arrangement. We then relate the reported pressure readings to the actual measurement points. Pressure across a pump, pressure at a remote branch and the static pressure of the circuit describe different conditions. Our initial record includes speed command, run feedback, relevant valve states and the time of the symptom. This prevents a change elsewhere in the network from being mistaken for an isolated pump defect.',
        '我们先确认水泵服务冷冻水、采暖热水还是冷却水，并核对正常主备关系。随后把报修中的压力读数对应到真实测点：泵两端压差、远端支路压差和系统静压，反映的是不同条件。初始记录包含转速指令、运行反馈、相关阀位和现象出现时间，避免把网络其他位置的变化，误判为某一台水泵本体损坏。'
      ]],
      [['Vibration needs a mechanical and hydraulic assessment','振动需要同时考虑机械与水力条件'],[
        'Our inspection distinguishes the source and timing of vibration rather than diagnosing a bearing from noise alone. We consider mounting, pipe support, coupling arrangement and the operating point alongside the pump and motor condition. A symptom that appears only at one drive speed can require a different assessment from vibration present throughout the working range. We compare similar operating conditions where possible and review recent work. Findings that call for dismantling or specialist measurement are identified separately, so the proposed repair remains tied to what has actually been established.',
        '我们区分振动的位置和出现时点，不凭声音就认定轴承故障。检查会同时考虑固定、管道支撑、联轴器结构、工作点，以及泵和电机的状态。只在某一变频转速出现的现象，与整个运行范围都存在的振动，可能需要不同判断。我们尽量在相似工况下比较，并查阅近期作业记录；需要拆检或专项测量才能确认的项目，会单独列出，使维修建议始终对应实际证据。'
      ]],
      [['Seal replacement also depends on the operating conditions','换密封也要看其工作条件'],[
        'We identify where the fluid escapes and confirm the installed seal type, pump model and operating liquid before selecting parts. Mechanical seal arrangements depend on their intended pressure, temperature and fluid conditions. A damaged seal may be the part that leaks while vibration or unsuitable operation contributes to the failure. We therefore discuss related findings before presenting a seal change as the complete solution. The scope also accounts for access, compatible components and any associated alignment or reinstatement work required by that particular pump arrangement.',
        '我们先确认液体从哪里泄出，再核对已装密封结构、泵型和工作介质，随后确定配件。机械密封的适用性与压力、温度、介质等条件相关。密封可以是直接漏水的部件，但振动或不适当工况也可能促成失效。因此，我们会把相关发现一起说明，不把换一个密封件直接描述为全部解决方案。范围还包括拆装空间、兼容件，以及该泵型所需的对中和恢复工作。'
      ]],
      [['We test the meaning of a low pressure reading','我们先验证低压差读数的含义'],[
        'A low differential pressure indication can reflect demand, speed control, measurement error or resistance in the connected circuit. We establish the sensing locations and compare the signal with an appropriate independent measurement where the scope allows. Available flow evidence and the relevant pump information provide context; a single gauge value is not a universal flow measurement. We also compare duty and standby behaviour without assuming the standby unit has identical condition. This reduces the chance of replacing a working pump while leaving a valve, sensor or control issue unresolved.',
        '低压差显示可能与需求、转速控制、测量误差或关联水路阻力有关。我们明确传感器位置，在约定范围允许时，用适当独立测量核对信号，并结合流量证据和对应泵资料解释读数。单个压力表数值不是通用流量测量。主泵与备泵的表现也会比较，但不预先假定备泵状态完全相同，以减少换掉正常水泵，却留下阀门、传感器或控制问题的风险。'
      ]],
      [['Isolation and standby arrangements shape the work','隔离与备用条件决定施工安排'],[
        'Before opening the circuit, we agree which areas depend on the pump and whether the intended isolation and standby path are usable. The proposal addresses drainage, access, lifting where required, associated connections and the available shutdown window. We clarify responsibilities for the condition of the working fluid and any separate water-system specialist work. Where an isolation valve does not provide the expected separation, the plan is revised before dismantling. These preparations make the repair practical for an occupied building rather than simply a parts replacement on paper.',
        '打开水路前，我们确认哪些区域依赖该泵，以及计划使用的隔离和备用路径是否可用。方案会包含排水、进场、必要吊装、关联接口和停机时段，并明确工作介质状态及另行水系统专业作业的责任。隔离阀不能达到预期分隔效果时，我们在拆卸前修订计划。这些准备让维修真正适合在用楼宇，而不是只在报价单上更换一个部件。'
      ]],
      [['Return to duty includes controls and recorded readings','复机同时核验控制与运行读数'],[
        'Following reinstatement, we review leakage and vibration under the available working conditions and confirm normal commands produce the expected response. Where included, the checks cover duty and standby transition, relevant alarms and feedback at the building controls. We record the comparison conditions so a quieter sound or different pressure is not presented without context. The handover identifies the replaced components, associated work and outstanding conditions. Future servicing can then compare the same asset and measurement points instead of relying on a general statement that the pump was running.',
        '恢复后，我们在可用工况下复查漏水和振动，确认正常指令能得到预期响应。约定范围包含时，核验主备切换、相关报警及楼控反馈。比较条件会一并记录，不把声音变轻或压力改变脱离工况单独呈现。交付还说明更换部件、关联作业和未解决条件，使后续保养能够对同一设备、同一测点进行比较，而不只是留下一句“水泵在运行”。'
      ]]
    ],[seal,pumpForum,waterSystems]),
  revision('chilled-water',
    ['We trace weak cooling from the plant through the water circuit to the affected coils. Flow, temperatures, valve response and airflow are interpreted together before a repair or adjustment is proposed.','我们沿主机、水路到受影响盘管追查供冷不足，把流量、水温、阀门响应和风量一起分析，再提出维修或调校范围。'],[
      [['We locate the extent of the cooling loss','我们先明确供冷下降的范围'],[
        'We begin by relating the affected rooms, floors or tenancies to their serving equipment. A complaint confined to one coil suggests a different starting point from a whole building losing cooling at the same time. We review the timing against occupancy, weather, plant staging and recent work, using the available site records. This creates a working system map before any adjustment is considered. Where drawings and labels disagree, that uncertainty is resolved or clearly recorded so the investigation does not follow the wrong branch or assume unrelated rooms share one circuit.',
        '我们先把受影响房间、楼层或租户，与服务它们的设备对应起来。单个盘管供冷下降，与整楼同时失冷，排查起点不同。我们结合现有记录，把发生时间与使用情况、天气、主机投切及近期施工对照，在考虑调校前建立工作系统图。图纸和标识不一致时，会先核实或清楚记录这个不确定性，避免查错支路，或假定互不关联的房间使用同一水路。'
      ]],
      [['Plant water and terminal water must be compared together','主机与末端水温要成组比较'],[
        'Our readings connect plant leaving and returning water with the relevant distribution branch and coil. We review the evidence of flow, pump duty and valve response at the same operating time. If the plant is meeting its intended water condition but the coil is not receiving useful cooling, the distribution path and terminal become the focus. If the plant itself is not recovering, the investigation stays upstream. Temperature readings without their location, time and load are kept as observations rather than treated as a complete capacity diagnosis.',
        '我们的读数把主机出回水、相关输配支路和盘管连在一起，在同一工况下核对流量证据、泵状态及水阀响应。主机已达到应有水温，而盘管仍得不到有效供冷时，重点转向输配和末端；主机本身无法恢复时，则继续查上游。没有测点位置、时间和负荷背景的温度读数，会作为观察记录保留，不直接当成完整能力诊断。'
      ]],
      [['A small temperature difference needs operating context','低温差需要结合负荷解释'],[
        'We interpret the difference between supply and return temperatures with the actual demand and the way the system is connected. Light load, water distribution and coil heat transfer can all affect the result. Published district-cooling research also shows why a reading at a heat exchanger cannot simply be treated as a local coil diagnosis. We compare valve positions, airflow and temperature trends before considering changes. We do not turn a study’s design conditions or another building’s measured values into a target for this installation.',
        '我们把供回水温差与实际需求、系统连接方式一起解释。低负荷、水量分配和盘管换热都可能影响结果。区域供冷研究也提醒我们，换热器处的读数不能直接当作某个末端盘管的故障判断。因此，考虑变更前，我们会对照阀位、风量和温度趋势，不把论文中的设计工况或其他建筑实测值，直接作为本项目目标。'
      ]],
      [['The valve, coil and air path form one delivery chain','水阀、盘管和气流共同决定末端表现'],[
        'At an affected air handler or fan coil, we compare the requested valve position with its actual response and the available water conditions. The air path is reviewed as well, because restricted airflow or an unsuitable operating state can limit heat exchange even when cold water is present. We distinguish a control issue from a physical restriction and from a component that needs repair. This combined assessment avoids treating every warm room as a chiller failure or every low temperature difference as a reason to increase pump speed.',
        '在受影响空气处理机组或风机盘管处，我们核对水阀请求与实际动作，以及可用水路条件，同时检查气流路径。即使有冷水，风量受限或运行状态不适当，也会影响换热。我们区分控制问题、物理阻塞和需要维修的部件，避免把每个房间偏热都归为主机故障，也避免一看到低温差就提高泵速。'
      ]],
      [['We define targeted work and permitted changes','我们按证据确定作业与允许变更'],[
        'A repair proposal identifies the condition that limits delivery, the supporting findings and the equipment affected. Work might involve an accessible strainer, a verified valve fault or an inaccurate measurement, but these possibilities are not interchangeable. We agree isolation, tenant access and permitted control changes before work on an operating circuit. Where a diagnosis depends on a shutdown or access behind finishes, that dependency is visible in the scope. The objective is a repair that addresses the identified restriction without introducing an unexplained change elsewhere in the system.',
        '维修建议会列出限制供冷的条件、支持证据和受影响设备。作业可能涉及可检修的水路过滤器、已确认阀门故障或不准确测量，但这些不是可以相互替代的判断。在用回路作业前，我们明确隔离、租户进场和允许的控制修改。必须停机或打开饰面才能继续调查的情况，会在范围中说明，使方案针对已识别限制，同时减少对系统其他部分造成无解释变动的可能。'
      ]],
      [['Recovery is checked along the same delivery path','恢复后沿同一路径复核'],[
        'After the agreed work, we revisit the plant, branch and affected terminal under the available load. We confirm the relevant command and response, compare the recorded readings and review whether the original complaint has been resolved in the occupied area. A change in plant temperature alone is not the whole handover. The report records the test conditions, any retained limitations and the need for additional observation if the peak-load complaint cannot be reproduced. These records give planned maintenance a useful baseline rather than a collection of unrelated readings.',
        '作业后，我们在可用负荷下再次核对主机、支路和受影响末端，确认相关指令与响应，对比记录读数，并复查使用区域的原有问题是否解决。交付不只看机房水温是否改变，还会说明测试条件、沿用部件的限制，以及高峰负荷问题未能复现时需要继续观察的安排。这些记录能成为后续计划维保的基线，而不是一组互不关联的数值。'
      ]]
    ],[deltaPaper,waterSystems,bridgeForum]),
  revision('bms',
    ['We connect the alarm history with field measurements, equipment feedback and the authorised control sequence. That helps separate faulty information from a mechanical fault or an interface problem before changes are made.','我们把报警记录、现场测量、设备反馈和授权控制顺序对应起来，先区分信息失真、机械故障与接口问题，再安排处理。'],[
      [['We reconstruct the event before clearing its history','我们先保留事件先后关系'],[
        'Our starting point is the sequence around the first reported event, not simply the latest red symbol on the BMS graphic. We relate timestamps, plant status and available trends to the equipment and areas affected. A high-level alarm can follow an earlier change elsewhere in the sequence. With the facilities team, we establish whether schedules, overrides or recent works changed what should have happened. This preserves the difference between an initiating fault and the later protective response, and gives intermittent problems a more useful record than repeated resets alone.',
        '我们的起点是首个事件前后的顺序，而不只是楼控画面上最后出现的红色图标。我们将时间戳、主机状态和现有趋势，与具体设备及区域对应起来。上层报警可能是控制链中更早变化的结果，因此会与设施团队核对时间表、手动强制指令或近期施工是否改变了原定运行。这样才能保留初始故障与后续保护响应的区别，也为间歇问题留下比反复复位更有用的记录。'
      ]],
      [['Each point needs a known meaning','每个点位都要明确含义'],[
        'We establish whether a displayed point is a command, measured value, calculated value or equipment feedback. Similar labels can hide different meanings, especially after an upgrade or third-party integration. We review the available point descriptions and controller information before comparing values. A pump enabled point does not by itself confirm circulation, and a valve command does not prove movement. Where the installed records are incomplete, we identify the mapping work required rather than interpreting the graphic as a verified diagram of the physical system.',
        '我们先明确画面点位是指令、测量值、计算值还是设备反馈。升级或第三方集成后，名称相近的点位可能实际含义不同，因此比较读数前会核对点位说明和控制器资料。泵启用点不能单独证明循环，水阀指令也不能证明阀门已动作。现有记录不完整时，我们说明需要做哪些点位对应工作，而不会把画面直接当成已核实的物理系统图。'
      ]],
      [['We compare the signal with the field condition','我们把信号与现场状态对照'],[
        'When a temperature, pressure or status conflicts with the reported conditions, we review the measurement and its signal path. This may involve comparing a suitable independent reading with the installed sensor information and controller input. A suspicious value is not automatically a failed sensor: scaling, location, wiring or the underlying process can also matter. Data-driven fault diagnosis research reinforces the importance of usable measurements and system context. We apply that principle as evidence checking, without suggesting that a general research model identifies this building’s fault automatically.',
        '温度、压力或状态与报修现象不符时，我们会检查测量及信号路径，将适当的独立读数与已装传感器资料、控制器输入对照。异常数值不一定就是传感器损坏，量程换算、安装位置、线路和实际工况都可能相关。数据驱动故障诊断研究同样重视测量质量与系统背景；我们把这一点用于证据核验，不会声称通用研究模型能自动判定本楼宇的故障。'
      ]],
      [['Command, feedback and mechanical response stay separate','指令、反馈和机械响应分别核验'],[
        'We follow the approved operating sequence through the relevant controller, drive, actuator and mechanical equipment. The comparison distinguishes a command that is absent, a signal that does not arrive and equipment that cannot respond as expected. An alarm from a drive may relate to its load or supply as well as the drive itself. We also establish who controls each interface. This avoids replacing a controller for a downstream mechanical restriction or attempting a software change where the actual issue belongs to another system owner.',
        '我们沿批准的运行顺序，核对相关控制器、变频器、执行器和机械设备，区分没有下发指令、信号没有到达，以及设备无法按预期响应。变频器报警除了驱动器本身，还可能涉及负荷或供电。各接口由谁管理，也会事先明确，避免因下游机械受限就更换控制器，或在问题属于其他系统责任方时，直接尝试软件修改。'
      ]],
      [['Changes are agreed before they are applied','修改前明确范围与恢复方式'],[
        'Once the cause is supported, we agree the permitted hardware, configuration or sequence work with the authorised site team. The plan identifies the affected areas, dependencies, available backup information and how normal operation will be restored if the change cannot be accepted. We preserve relevant protective functions and equipment limits. Third-party access or proprietary interfaces may require another party’s involvement, which is made clear in the quotation. A quick alteration that suppresses an alarm is not presented as a completed repair without evidence from the controlled equipment.',
        '原因获得证据支持后，我们与获授权的现场团队确认硬件、配置或逻辑作业范围。计划会说明受影响区域、依赖条件、可用备份，以及修改不能接受时怎样恢复正常运行，保留相关保护功能和设备限制。第三方访问或专有接口需要其他单位配合时，会在报价中明确。快速压掉一个报警，不会在没有实际设备证据的情况下被当作维修完成。'
      ]],
      [['Handover includes trends and the change record','交付包含趋势与变更记录'],[
        'We verify the agreed operating sequence at the field equipment and confirm that the BMS reports the intended status. Relevant alarms, normal transitions and any agreed standby response are reviewed together. The handover records what changed, the conditions used to test it and any remaining access or operating limitation. Where a fault depends on a weather change or an extended runtime, we define the follow-up observation rather than claiming it has been reproduced. The resulting record supports later maintenance and makes future alterations easier to assess responsibly.',
        '我们在现场设备上验证约定运行顺序，并确认楼控正确显示相应状态，同时复核相关报警、正常状态转换及约定备用响应。交付记录说明改了什么、使用什么条件验证，以及仍存在的访问或工况限制。依赖天气变化或长时间运行的问题，会明确后续观察安排，不声称已经复现。这样的记录既支持以后的维保，也让下一次调整更容易被负责任地评估。'
      ]]
    ],[emis,fddPaper]),
  revision('ppm',
    ['We build maintenance agreements around the actual assets, operating duties and access arrangements. Clear tasks, operating checks and a useful defect record make the agreement easier to manage over time.','我们围绕真实设备、运行任务和进场条件制定维保协议，把工作项目、运行核验和缺陷记录写清，方便持续管理。'],[
      [['We define the equipment and service boundaries','先把设备与服务边界列清'],[
        'A useful agreement starts with an asset register that matches the site. We identify indoor and outdoor units, central plant, pumps, terminal equipment and the controls included in the proposed work. Shared equipment and tenant-owned equipment may have different responsibilities, so those boundaries are stated explicitly. We also note where access or asset information still needs confirmation. This prevents a broad phrase such as complete HVAC maintenance from concealing important exclusions, and gives the facilities team a practical basis for comparing quotations that otherwise appear similar.',
        '实用的维保协议，应从与现场一致的设备台账开始。我们列明拟纳入的室内外机、中央主机、水泵、末端及控制系统。共用设备与租户自有设备可能由不同单位负责，边界需要明确；尚待确认的通道或资产资料也会注明。这样能避免“全面暖通维护”掩盖重要除外项目，并让设施团队比较看似相近的报价时，有真正对应设备和工作的依据。'
      ]],
      [['Tasks follow the equipment and its condition','维保项目结合机型与状态确定'],[
        'We develop tasks from the applicable equipment information, operating hours, environment and observed condition. A roof-mounted unit, a hotel fan coil and a water-cooled chiller do not share one interchangeable checklist. Routine access and inspection work is distinguished from specialist testing, major cleaning or replacement parts. Frequencies are agreed around the assets and site duties rather than copied from a generic schedule. Where a finding changes the required work, we identify the additional scope before treating it as part of the normal visit.',
        '我们结合对应设备资料、运行时长、环境和已观察状态制定项目。屋顶机、酒店风机盘管和水冷主机，不能共用一份可随意替换的清单。常规进场和检查，与专项测试、深度清洁或更换配件会分别说明；周期也围绕设备和现场任务约定，不照搬通用日程。现场发现使所需工作发生变化时，会先明确新增范围，不直接当作正常到访已经包含的项目。'
      ]],
      [['We include how the plant operates','保养也关注实际运行方式'],[
        'Our maintenance planning considers operation as well as physical condition. Schedules, repeated alarms, unusual overrides and changes in the occupied areas can explain why apparently serviceable equipment performs poorly. We review the available records with the site team and identify the operating checks included in the agreement. Any adjustment still requires the appropriate authority and a defined verification scope. This keeps planned servicing connected with the building’s use while avoiding a promise that every control issue or optimisation project is automatically included in a routine maintenance fee.',
        '维保计划不仅看外观和部件，也看设备怎样运行。时间表、反复报警、异常覆盖状态，以及使用区域的变化，都可能解释设备看似完好却表现不佳的原因。我们与现场团队查看现有记录，明确协议包含哪些运行核验。任何调整仍需相应授权和验证范围，使计划保养与楼宇实际使用相连，同时避免承诺所有控制问题或优化项目都自动包含在常规维保费用中。'
      ]],
      [['Visits are coordinated with access and shutdowns','到访安排衔接进场与停机条件'],[
        'We plan work around tenant access, roof or plant-room entry and the equipment that must remain available. The agreement identifies booking responsibilities and the activities that need a separate isolation or shutdown arrangement. Where service access is obstructed, the resulting limitation is recorded rather than marking the inaccessible task as completed. We also distinguish ordinary visits from urgent fault attendance and agree the relevant communication route. These details help the site team organise the building and reduce misunderstandings about what can reasonably be accomplished during an allocated visit.',
        '我们围绕租户进场、屋面或机房通道，以及必须保持可用的设备安排作业。协议会明确预约责任，说明哪些项目另需隔离或停机。检修位置被遮挡时，记录由此产生的限制，不把无法到达的项目标为完成。正常到访与紧急故障响应也会分开，并约定沟通路径。这些细节方便现场组织楼宇使用，减少双方对一次预留到访究竟能完成什么产生误解。'
      ]],
      [['Reports distinguish observations from approved work','报告区分发现、建议与已授权作业'],[
        'The service record identifies the asset, work undertaken, relevant operating conditions and defects found. We distinguish an observation needing further investigation from a confirmed component fault and from a repair already approved. Priorities reflect the site’s equipment duties and the effect of a defect, not simply the order in which it was noticed. Photographs or readings are included where they explain the finding. A clear action record helps the facilities team follow outstanding items without mistaking an inspection report for evidence that all defects were repaired.',
        '服务记录会对应设备、已完成项目、相关工况和发现的缺陷。需要继续调查的观察、已确认部件故障，以及已经授权的维修，会分别记录。优先级结合设备职责和缺陷影响确定，不只是按发现先后排列；照片或读数用于解释实际问题。清晰的待办记录便于设施团队跟进，也避免把一份检查报告误认为所有缺陷已经修复的证明。'
      ]],
      [['The programme is reviewed as the building changes','楼宇变化时复核维保计划'],[
        'We use the accumulated asset and defect history to review whether the agreed programme remains suitable. Changes in occupancy, operating hours or plant configuration can affect access, wear and the operating checks that matter. Recurring faults may justify a separate investigation rather than another identical service visit. We discuss those findings and any proposed variation before changing the agreement. The objective is an understandable maintenance record that supports planning, with responsibilities and remaining work visible, rather than a fixed list that gradually stops reflecting the building it serves.',
        '我们利用累积的设备和缺陷记录，复核约定计划是否仍然适合现场。人员使用、运行时段或机房配置变化，都可能影响进场、磨损和重要运行检查。反复故障也可能需要单独调查，而不是再做一次完全相同的保养。调整协议前，我们会说明这些发现及拟议变更，使维保记录真正支持计划安排，让责任和剩余工作持续可见，而不是一份逐渐脱离实际楼宇的固定清单。'
      ]]
    ],[omGuide,emis,commissioning]),
  revision('chiller-planned-maintenance',
    ['We prepare chiller maintenance from the unit history, its water circuits and the building’s operating needs. Planned checks, shutdown work and restart verification are agreed as one coordinated scope.','我们结合主机记录、水路及楼宇使用安排维保，把运行检查、停机作业和复机核验作为一个协调范围确认。'],[
      [['The maintenance scope starts with the actual plant','维保范围从真实机房配置出发'],[
        'We identify the chiller model, refrigerant system and the water circuits connected to it before assembling the maintenance scope. Air-cooled, water-cooled and reversible heat-pump equipment have different associated components and duties. A water-cooled plant also depends on its heat-rejection circuit, which is distinguished from the chilled-water loop. The asset register and manufacturer information determine which tasks belong to this visit and which require another specialist or agreement. This avoids applying one annual checklist to equipment whose construction and operating responsibilities are materially different.',
        '制定范围前，我们先确认主机型号、冷媒系统及所连接水路。风冷、水冷和可逆热泵设备的关联部件与运行职责不同；水冷机房还依赖散热回路，需要与冷冻水回路区分。设备台账和厂家资料决定本次项目，以及哪些工作需另由专业单位或其他协议承担，避免给结构和责任明显不同的主机套用同一份年度清单。'
      ]],
      [['We use the history to prepare the shutdown','我们利用历史记录准备停机作业'],[
        'Before the planned visit, we review the available alarms, previous defects and records of repairs or changed operating conditions. We relate recurring events to load and plant staging where the information permits. The preparation identifies parts, access and additional investigation that may be needed while the unit is unavailable. It also distinguishes an unresolved issue from an item already corrected. A planned shutdown should create an opportunity to address supported findings, rather than discovering after isolation that a required component, approval or access arrangement is missing.',
        '计划到访前，我们查看现有报警、历史缺陷、维修记录及工况变化，条件允许时把反复事件与负荷和投切对应。准备工作会明确停机期间可能需要的配件、通道和进一步调查，也区分尚未解决与已经处理的问题。这样能把计划停机用于有依据的工作，而不是隔离后才发现缺少配件、授权或必要进场安排。'
      ]],
      [['Operating readings provide a useful comparison','运行读数要有可比较的背景'],[
        'Where the plant can be operated before shutdown, we record the available conditions and compare them with relevant historical information. Water temperatures, circulation evidence, equipment status and the operating load are considered together. Manufacturer logs can guide the unit-specific information to collect, but their listed values or visit intervals are not copied across different machines. We identify readings that cannot be obtained and the reason. The result is a baseline that gives later observations context rather than a collection of numbers without a reliable relationship to the equipment duty.',
        '主机能够在停机前运行时，我们记录可用工况，并与相关历史资料比较，把水温、循环证据、设备状态及运行负荷一起分析。厂家运行表可帮助确定具体机型应采集的信息，但其中数值或周期不会照搬到其他设备。无法取得的读数及原因，也会注明，使记录成为后续可用的比较基线，而不是一组与设备任务没有可靠联系的数字。'
      ]],
      [['Offline tasks are matched to access and responsibility','停机项目与通道和责任相匹配'],[
        'The shutdown plan defines the unit and circuits to be isolated, the tasks authorised and the services needed for reinstatement. We coordinate access to serviceable components and any agreed cleaning or component work with the building’s available downtime. Water quality, specialist testing and refrigerant work are assigned to the applicable scope and competent personnel rather than assumed to be included in every visit. If an inaccessible component or unexpected condition prevents the planned task, that is documented and discussed before the unit is described as fully maintained.',
        '停机计划会列明隔离的机组和回路、已授权项目，以及恢复所需条件。我们把可维护部件的通道、约定清洁或部件作业，与楼宇可用停机时段协调。水质、专项检测和冷媒工作，按适用范围与合适人员分工，不默认每次到访全部包含。部件无法到达或意外条件阻止计划工作时，会记录并说明，不直接把主机描述成已完成全部维保。'
      ]],
      [['Restart verification covers the connected system','复机核验覆盖关联运行'],[
        'After the agreed work, we review the conditions needed for restart and observe the unit’s response within the approved operating sequence. Relevant flow proving, control interfaces and alarm indications are considered alongside the plant water response. Where included, we verify the transition between available units and the status reported to the BMS. The checks are matched to the equipment information and the site arrangement. A successful local start is not used as the sole evidence that the building can accept the plant back into its normal duty.',
        '约定作业完成后，我们复核启动条件，在批准的运行顺序中观察机组响应，将相关水流确认、控制接口和报警显示，与主机水温表现一起核验。范围包含时，还会复核可用机组之间的切换及楼控状态。各项检查对应设备资料和现场配置，不会仅凭主机本地成功启动，就认定楼宇已具备接回正常运行的全部条件。'
      ]],
      [['The handover separates completion from follow-up','交付把已完成与后续事项分开'],[
        'Our report identifies completed tasks, replaced items, observed conditions and work that remains outside the visit or requires further approval. We retain the comparison information needed for later servicing, including limitations caused by the available load. An issue that appears only during hotter weather or a different staging pattern may need a defined return review. Any change in readings is reported with its context; it is not turned into a promised efficiency gain without an appropriate measurement basis. The maintenance history then remains useful for the next shutdown and future replacement decisions.',
        '报告会列明完成项目、更换部件、观察条件，以及本次范围外或仍需批准的工作，并保留以后保养所需的比较资料，包括当时负荷造成的限制。只在更热天气或其他投切组合下出现的问题，会安排明确的后续复核。读数变化与背景一起报告，没有适当测量依据时，不转化为节能保证。这样的维保历史，也能支持下一次停机和今后换新判断。'
      ]]
    ],[chillerIom,omGuide,commissioning]),
  revision('commercial-chiller-replacement',
    ['We plan an occupied-building chiller changeover around present demand, compatible interfaces and the cooling that must remain available. Staging, temporary arrangements and commissioning are defined before removal begins.','我们围绕当前需求、接口兼容和必须保留的供冷能力，规划在用楼宇换机；拆旧前先明确分阶段作业、临时安排和调试。'],[
      [['The replacement must fit today’s building','换新应适合今天的楼宇需求'],[
        'We compare the existing equipment records with present operating demand, hours and the areas served. The nameplate of an old chiller describes the former selection, but does not by itself establish the right new unit. We review the required water conditions, available flow information, electrical and control interfaces and practical service access. Where the load evidence is incomplete, the proposal identifies the assessment still needed. This provides a clearer selection basis than replacing a retired model by nominal capacity alone and discovering interface constraints only after the new equipment arrives.',
        '我们把旧机资料与当前运行需求、时段和服务区域比较。旧机铭牌说明过去的选型，并不能单独确定合适的新设备。评估会核对所需水路条件、已有流量资料、电气和控制接口，以及实际检修空间；负荷证据不足时，会在方案中明确仍需完成的评估。这样比只按名义容量寻找替代品更有依据，也减少新机到场后才发现接口条件不符的情况。'
      ]],
      [['We agree the cooling that must remain available','先约定必须维持的供冷服务'],[
        'The facilities team and our project planning establish which areas can tolerate interruption and which depend on continued cooling. We compare the remaining plant with that agreed duty and identify dependencies before promising a staged changeover. Temporary equipment may require practical connection, power, access and control arrangements of its own. These are assessed as part of the project rather than added as an assumption. The plan also identifies who can authorise a shutdown and the conditions that would require postponement or a return to the previous operating arrangement.',
        '我们与设施团队明确哪些区域可以中断，哪些必须持续供冷，并在承诺分阶段换机前，把剩余机组与约定任务及依赖条件比较。临时设备也可能需要独立的接管、供电、进场和控制安排，必须纳入评估，不能只作为假定补充。计划同时说明停机由谁授权，以及哪些条件出现时需要延期，或回到原有运行安排。'
      ]],
      [['Enabling work is defined before the old unit leaves','拆旧前确定接口与准备工程'],[
        'We review isolation boundaries, pipe connections, supports and the information needed to integrate the proposed equipment. Existing pumps, valves or electrical supplies are not assumed suitable merely because they served the old unit. Any reuse assessment is recorded alongside the work needed to adapt the installation. We agree drainage and reinstatement responsibilities for the affected water circuits and preserve the separation of chilled, heating and condenser-water duties. This makes each stage reviewable before the project reaches an irreversible removal or connection activity.',
        '我们核对隔离边界、配管接口、支撑和新机接入所需资料。已有泵、阀门或供电曾服务旧机，并不自动证明适合新机；沿用评估和需要的改接作业会一起说明。受影响水路的排放、恢复责任也会明确，继续区分冷冻、采暖与冷却水任务，使各阶段在进入拆旧或连接这类难以回退的活动前，都有可审查的依据。'
      ]],
      [['Lifting and access are part of the building plan','吊装与通道纳入楼宇作业计划'],[
        'The route into and out of the site is checked against equipment dimensions, available openings and the agreed lifting method. We coordinate the areas that need separation from occupants and the responsibilities for supporting structure, weatherproofing and disturbed finishes. Outdoor works also depend on suitable conditions and the relevant site arrangements. The quotation distinguishes these associated activities from the chiller supply itself. Clear sequencing reduces the chance that a technically suitable unit becomes difficult to install or that enabling work is left unresolved during the planned interruption.',
        '我们按设备尺寸、可用开口和约定吊装方式核对进出路线，协调需要与使用人员分隔的区域，以及支撑结构、防水和受影响饰面的责任。室外作业还要满足适宜条件及现场安排。报价会把这些关联工作与主机供货分开说明，通过清楚排序，减少设备技术上合适却难以安装，或计划停机时准备工程仍未落实的情况。'
      ]],
      [['Commissioning tests each stage and its interfaces','调试核验每一阶段及控制接口'],[
        'We define commissioning responsibilities and acceptance checks before the new unit starts. The sequence links the equipment start with water circulation, relevant control signals, plant staging and the response of the connected building. Where several units operate together, transitions matter as well as steady operation. We agree how a stage will be reviewed before the next portion of plant is removed or altered. Any manufacturer-specific startup requirement and third-party controls involvement is identified in the plan, so a local running indication is not mistaken for completion of the whole project.',
        '新机启动前，我们先明确调试责任和验收项目，把设备启动、水循环、相关控制信号、机组投切和楼宇响应串联核验。多台设备共同运行时，状态转换与稳定运行同样重要；下一部分机组拆除或改动前，也会按约定审查当前阶段。厂家特定开机要求和第三方楼控参与会在计划中说明，不以一个本地运行指示代替整项工程完成。'
      ]],
      [['Handover creates a usable operating baseline','交付形成可持续使用的运行基线'],[
        'The final record brings together the installed equipment, retained components, commissioning results and the operating conditions available during testing. We confirm the documents and control information needed for the site team’s normal operation and future maintenance. Where peak conditions could not be demonstrated, the remaining verification is described with a suitable follow-up arrangement. Research on commissioning supports treating the installation as a connected system, but its published project outcomes are not a forecast for this building. Our handover remains specific to the agreed work and the evidence collected here.',
        '最终记录汇总新装设备、沿用部件、调试结果及当时可用测试工况，并确认现场团队日常运行和后续维护需要的文件、控制资料。高峰条件未能展示时，会说明剩余核验及合适的后续安排。调试研究支持从关联系统角度评估安装，但其中其他项目的结果，不是本楼宇的预测；我们的交付始终对应约定工作和本现场采集的证据。'
      ]]
    ],[waterSystems,replacement,commissioning])
];

export const plantSeriesRevisions:readonly AdviceEditorialRevision[]=[
  revision('water-and-controls',
    ['We connect the heat source, circulating water, terminal equipment and building controls when assessing central plant. Each part has a distinct duty, and the diagnosis follows how they respond together.','我们评估中央机房时，会把热源、循环水、末端和楼控连接起来看，明确各自任务，并沿它们的实际协同响应判断问题。'],[
      [['Separate the water circuits before following a fault','追查故障前先区分各条水路'],[
        'We map the actual plant arrangement before comparing temperatures or alarms. Chilled water carries cooling to coils, heating hot water supplies heating, and condenser water may carry rejected heat from a water-cooled chiller to separate heat-rejection equipment. Not every building contains all three. A heat exchanger can also separate two hydraulic circuits that exchange heat without sharing the same water. We relate the drawings to the installed equipment and labels, so the first useful distinction is which circuit and function are affected rather than whether a pipe simply feels warm or cold.',
        '比较水温或报警前，我们先对应真实机房结构。冷冻水向盘管输送冷量，采暖热水供应热量，水冷机组的冷却水则可能将排热送到独立散热设备，并非每栋楼都同时具备三条回路。换热器也可让两条不共用介质的水路交换热量。我们将图纸与设备和标识核对，先明确受影响的是哪条回路、哪项功能，而不是只看管道冷热。'
      ]],
      [['Heat production and heat delivery are different duties','产冷产热与输送承担不同任务'],[
        'The central unit changes the water condition, while the distribution network and terminal coils carry that effect into occupied areas. We therefore compare the source response with the conditions at the relevant branch and coil. A plant controller meeting its local target does not guarantee that a remote room receives the intended output. Conversely, one poorly performing terminal does not establish that the central chiller has failed. Our assessment keeps these handoffs visible and uses the same operating time where possible, so an unrelated reading from another load period does not distort the diagnosis.',
        '中央主机改变水路工况，输配网络和末端盘管再把作用送到使用区域，因此我们会把热源响应与相关支路、盘管条件比较。本地主机达到目标，不保证远端房间得到预期能力；单个末端表现不佳，也不能证明中央主机故障。评估会明确这些交接环节，尽量在同一时段取证，避免把其他负荷时段的无关读数混入判断。'
      ]],
      [['Pump feedback is compared with hydraulic evidence','泵反馈需要与水力证据对照'],[
        'We distinguish an electrical run indication, a speed command and evidence of circulation. The pump and the connected circuit work together, so the meaning of a differential pressure value depends on the sensing points and operating state. A remote pressure signal can serve a control purpose that differs from a measurement directly across the pump. We review the installed arrangement and applicable equipment information before proposing a change. This avoids using a convenient displayed value as a universal measure of flow or treating more speed as the automatic answer to weak delivery.',
        '我们区分电气运行指示、转速指令和实际循环证据。泵与所连水路共同工作，压差读数的意义取决于测点及工况；远端压力信号的控制用途，也可能与泵两端直接测量不同。提出修改前，我们核对已装结构和对应设备资料，避免把画面上方便读取的数值，当作通用流量测量，或把提高转速作为供冷不足的自动答案。'
      ]],
      [['Coils need the intended valve and air response','盘管需要水阀与气流相互配合'],[
        'A terminal coil exchanges heat between water and the passing air. We review its valve demand and response together with water conditions, fan operation and the accessible air path. A restriction on either side can affect room delivery, and an apparently normal valve command does not prove useful movement or flow. We keep the diagnosis specific to the terminal and its serving circuit. That distinction helps define whether the work belongs to an actuator, a water-side component, an airflow issue or an upstream source problem, instead of replacing unrelated parts in sequence.',
        '末端盘管在水与经过的空气之间换热，我们会将水阀需求和实际响应，与水路条件、风机及可检查的气流路径一起评估。任一侧受限，都可能影响房间能力；正常阀门指令也不能证明有效动作或流量。诊断会对应具体末端及其服务水路，明确作业属于执行器、水侧部件、气流问题还是上游热源，减少依次更换无关配件的情况。'
      ]],
      [['Building controls connect observations over time','楼控把不同时点的观察连接起来'],[
        'BMS records can connect schedules, commands, temperatures, pressure and equipment feedback over a useful period. We check the meaning and reliability of those points before relying on a trend. A calculated value, a field measurement and a command are not interchangeable. Research into fault diagnosis describes both the value of operating data and the limits of methods transferred between systems. In our field assessment, trends support comparison with the actual equipment; they do not remove the need to understand the site sequence or obtain authority before changing controls.',
        '楼控记录可将一段时间内的时间表、指令、水温、压力和设备反馈联系起来。依赖趋势前，我们先核实点位含义与可靠性；计算值、现场测量和指令不能互相替代。故障诊断研究既说明运行数据的价值，也指出方法跨系统应用的局限。现场评估中，趋势用于支持与实际设备比较，不替代理解本楼宇控制顺序，也不代替修改控制前的授权。'
      ]],
      [['Care and commissioning follow the complete chain','维护与调试沿完整链路核验'],[
        'For maintenance or replacement, we plan the relevant source, pumping, terminal and control work as connected responsibilities. Access, isolation, remaining capacity and the available shutdown period shape what can be completed. After work, we review the agreed sequence from demand through plant response to the affected areas and document the conditions used. Remaining defects and tests that need another load or season are stated separately. This gives the facilities team an understandable record of the system returned to service, rather than a set of isolated component checkmarks with no evidence of delivery.',
        '维保或换新时，我们把热源、水泵、末端和控制工作作为关联责任规划。进场、隔离、剩余能力和可用停机时段，决定实际能够完成的范围。作业后，从需求、主机响应到受影响区域核验约定顺序，并记录使用条件；仍有缺陷，以及需要其他负荷或季节才能完成的测试，会单独说明。交付由此成为对恢复运行系统的清楚记录，而不只是缺乏输送结果证据的一组部件勾选项。'
      ]]
    ],[waterSystems,emis,fddPaper])
];
