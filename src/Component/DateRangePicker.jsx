import React from 'react';
import { DatePicker, Space } from 'antd';



const { RangePicker } = DatePicker;

const DateRangePicker = ({value, onChange }) => (
  <Space direction="vertical" size={5} className="w-auto  ">
    <RangePicker   value={value}   onChange={onChange} 
       />
  </Space>
);

export default DateRangePicker;
