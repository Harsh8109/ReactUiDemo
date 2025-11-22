import React from 'react';
import RightCard from './RigthCard';


const RightContent = (props) => {
    console.log(props);
    

  return (
    <div id='right' className='h-full flex rounded-4xl overflow-auto flex-nowrap gap-10 p-6 w-3/4'>
      {props.users.map(function(elem,idx){

        return <RightCard key={idx} id={idx} color={elem.color} img={elem.img} tag={elem.tag}/>
      })}
    </div>
  );
}

export default RightContent;
