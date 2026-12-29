---
title: 작은 단순군과 궤도 세기
summary: 체 위의 SL₂와 그 몫군 PSL₂를 사영직선 위의 작용으로 살펴, 원소가 넷 이상인 체에서 PSL₂가 단순군임을 이와사와 판정으로 증명한다. 이어서 번사이드 보조정리로 궤도의 개수를 세고, 대칭으로 겹치는 색칠을 하나로 센다.
concepts:
  - special-linear-group-of-degree-two
  - iwasawa-criterion
  - simplicity-of-psl2
  - burnside-orbit-counting
  - counting-colorings-by-orbits
---

이 단원은 군의 작용을 두 가지 일에 씁니다. 하나는 새로운 단순군을 찾는 것이고, 다른 하나는 대칭으로 겹치는 것을 하나로 세는 것입니다. "군의 작용과 실로우 정리" 강의의 [[orbit-stabilizer-theorem|궤도–안정자 정리]]와 "군론 2" 강의의 [[commutator-subgroup|교환자 부분군]]을 알고 있다고 가정합니다.

[[special-linear-group-of-degree-two|체 위의 SL₂]]는 행렬식이 $1$인 $2 \times 2$ 행렬의 군을 아무 체 위에서 정의하고, 생성원과 중심, 원소의 개수, 교환자 부분군을 구합니다. [[iwasawa-criterion|이와사와 판정]]은 군이 집합에 작용하는 모습으로 정규부분군이 얼마나 적은지를 알아내는 방법입니다. 두 항목을 합치면 [[simplicity-of-psl2|PSL₂의 단순성]]이 나옵니다. $SL_2(F)$를 $I_2$와 $-I_2$로 나눈 몫군은 체 $F$에 원소가 넷 이상 있으면 단순군이고, 원소가 둘이나 셋이면 그렇지 않습니다. 예를 들어 원소가 일곱인 체에서는 원소가 $168$개인 단순군을 얻습니다. 원소가 $168$개인 교대군은 없으므로 이것은 교대군과 동형이 아닌 단순군입니다.

[[burnside-orbit-counting|번사이드 보조정리]]는 궤도의 개수가 고정점의 개수의 평균이라는 것입니다. "유한군의 표현론" 강의에서 지표로 얻은 등식을 두 가지로 세기만으로 다시 증명하고, 유한군이 진부분군의 켤레들로 덮이지 않는다는 것을 끌어냅니다. [[counting-colorings-by-orbits|대칭을 빼고 색칠 세기]]는 이 보조정리로 돌리거나 뒤집어 겹치는 목걸이와 팔찌를 하나로 셉니다.
