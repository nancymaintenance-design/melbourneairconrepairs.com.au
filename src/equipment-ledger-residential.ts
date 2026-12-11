import type { EquipmentLedger } from './equipment-ledger-types.ts';

export const residentialEquipmentLedgers: readonly EquipmentLedger[] = [
  {
    equipmentId:'wall-split',
    title:['Services for your split system','壁挂分体机服务'],
    overviewTitle:['End-to-end care for your split system','壁挂分体机安装、维修与持续维护'],
    items:[
      {sectionId:'installation',title:['Installation','安装与选型'],summary:['Room sizing, pipework and drainage','房间容量、配管与排水']},
      {sectionId:'repairs',title:['Fault diagnosis','故障诊断'],summary:['Cooling, heating, leaks and controls','冷暖故障、漏水与控制']},
      {sectionId:'maintenance',title:['Cleaning and servicing','清洗与保养'],summary:['Coils, filters, fans and drains','盘管、滤网、风机与排水']},
      {sectionId:'replacement',title:['Replacement','旧机换新'],summary:['Equipment compatibility and existing pipe assessment','设备兼容与原有配管评估']}
    ]
  },
  {
    equipmentId:'multi-split',
    title:['Multi-split services','多联分体服务'],
    overviewTitle:['Multi-head installation, repairs and coordinated maintenance','多联分体安装、故障维修与逐台保养'],
    items:[
      {sectionId:'installation',title:['Multi-head installation','一拖多安装'],summary:['Approved combinations, shared capacity and routes','认可组合、共用容量与走管']},
      {sectionId:'repairs',title:['Room and system faults','内机与系统故障'],summary:['Individual heads, communication and common equipment','单台内机、通讯与共用设备']},
      {sectionId:'maintenance',title:['System servicing','逐台保养'],summary:['Each indoor head and outdoor unit','各室内机与共用室外机']},
      {sectionId:'replacement',title:['Additions and replacement','内机增装与换新'],summary:['Available ports, capacity and compatible models','可用接口、容量与机型兼容']}
    ]
  },
  {
    equipmentId:'ducted',
    title:['Ducted system services','住宅风管空调服务'],
    overviewTitle:['Whole-home ducted installation, zoning and ongoing care','全屋风管安装、分区调校与后续维护'],
    items:[
      {sectionId:'installation',title:['Installation and retrofit','安装与旧屋加装'],summary:['Roof access, ducts and return paths','屋顶通道、风管与回风路径']},
      {sectionId:'repairs',title:['Faults and zoning','故障与分区调校'],summary:['Controls, zone dampers and uneven airflow','控制、分区风阀与风量不均']},
      {sectionId:'maintenance',title:['Ducted servicing','风管机保养'],summary:['Return filters, coils, fans and drains','回风滤网、盘管、风机与排水']},
      {sectionId:'replacement',title:['Replacement and conversion','换新与电冷暖改造'],summary:['Retained ducts and electric conversion assessment','风管沿用与改电冷暖评估']}
    ]
  },
  {
    equipmentId:'floor-console',
    title:['Floor console services','落地分体机服务'],
    overviewTitle:['Fixed floor console installation, repair and care','固定式落地分体机安装、检修与保养'],
    items:[
      {sectionId:'installation',title:['Console installation','落地机安装'],summary:['Low-level airflow, clearances and drain levels','低位送风、净空与排水标高']},
      {sectionId:'repairs',title:['Console fault diagnosis','落地机故障诊断'],summary:['Heating, fan noise and indoor leaks','制热、风机异响与室内漏水']},
      {sectionId:'maintenance',title:['Cleaning and servicing','清洁与保养'],summary:['Accessible filters, coil, fan and drainage','可达滤网、盘管、风机与排水']},
      {sectionId:'replacement',title:['Replacement and recess fit','换新与凹位适配'],summary:['Existing recess, connections and model fit','现有凹位、接口与机型适配']}
    ]
  },
  {
    equipmentId:'bulkhead',
    title:['Bulkhead system services','暗藏局部风管服务'],
    overviewTitle:['Concealed indoor unit installation, repairs and access planning','暗藏内机安装、维修与检修规划'],
    items:[
      {sectionId:'installation',title:['Concealed installation','暗藏安装'],summary:['Ceiling space, short ducts and access','吊顶空间、短风管与检修通道']},
      {sectionId:'repairs',title:['Leaks and airflow faults','漏水与风量故障'],summary:['Condensate pumps, leaks and weak airflow','冷凝水泵、漏水与送风不足']},
      {sectionId:'maintenance',title:['Indoor unit servicing','暗藏内机保养'],summary:['Filters, coils, fans and accessible drains','滤网、盘管、风机与可达排水']},
      {sectionId:'replacement',title:['Indoor unit replacement','室内机换新'],summary:['Compatible connections and indoor removal access','接口兼容与内机拆装通道']}
    ]
  },
  {
    equipmentId:'evaporative',
    title:['Evaporative cooler services','蒸发冷风机服务'],
    overviewTitle:['Rooftop evaporative cooler installation, servicing and replacement','屋顶蒸发冷风机安装、检修与换新'],
    items:[
      {sectionId:'installation',title:['Rooftop installation','屋顶机组安装'],summary:['Roof mounting, water, drains and ducts','屋顶固定、供排水与风管']},
      {sectionId:'repairs',title:['Cooling and water faults','降温与水路故障'],summary:['Water distribution, pumps, fan and controls','布水、水泵、风机与控制']},
      {sectionId:'maintenance',title:['Seasonal servicing','季节保养'],summary:['Pads, reservoir and seasonal operation checks','湿帘、水箱与季节运行检查']},
      {sectionId:'replacement',title:['Cooler replacement','冷风机换新'],summary:['Roof interfaces, retained ducts and connections','屋顶接口、风管及连接沿用']}
    ]
  }
];
