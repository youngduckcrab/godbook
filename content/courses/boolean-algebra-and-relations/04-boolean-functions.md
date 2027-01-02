---
title: 불 함수와 표준형
summary: 0과 1의 열에 0이나 1을 정해 주는 불 함수 전체를 불 대수로 보고, 모든 불 함수를 최소항과 최대항의 표준형으로 적는다. 몇 가지 연산만으로 모든 불 함수를 만들 수 있는지를 따져 NAND와 NOR이 혼자서 완전하며 두 변수 연산 가운데 그런 것은 둘뿐임을 증명한다.
concepts:
  - boolean-function
  - minterm-and-maxterm
  - minterm-and-maxterm-normal-forms
  - functionally-complete-set
  - nand-and-nor-are-complete
  - incomplete-sets-of-boolean-operations
  - single-complete-binary-operations
---

스위치가 몇 개 있고, 어떤 상태에서 불이 켜져야 하는지가 표로 정해져 있습니다. 그 표대로 움직이는 회로를 늘 만들 수 있을까요? 만들 수 있다면 어떤 부품이 필요할까요? 이 단원은 두 물음에 차례로 답합니다.

표 하나가 [[boolean-function|불 함수]] 하나입니다. 불 함수 전체는 앞 단원에서 본 불 대수의 한 예이므로, 앞에서 증명한 법칙과 순서와 원자를 그대로 쓸 수 있습니다. 점 하나에서만 켜지는 함수가 [[minterm-and-maxterm|최소항]]이고, 이것이 바로 원자입니다. 켜지는 점들의 최소항을 "또는"으로 이으면 표가 식이 됩니다. [[minterm-and-maxterm-normal-forms|표준형]]은 이렇게 적는 방법이 하나뿐이라는 것까지 말해 줍니다. 첫째 물음의 답은 "늘 만들 수 있다"입니다.

둘째 물음은 부품을 줄이는 쪽으로 갑니다. 정해진 연산만 되풀이해 모든 불 함수를 만들 수 있으면 그 연산의 집합을 [[functionally-complete-set|완전하다]]고 합니다. "만들 수 있는 것 전체"는 규칙으로 만든 가장 작은 집합이므로, 2단원의 구조적 귀납법이 여기서 쓰입니다. 부품은 한 종류까지 줄일 수 있습니다. [[nand-and-nor-are-complete|NAND와 NOR]]이 그런 부품입니다.

거꾸로 어떤 부품들로는 안 된다는 것은 만들어 보는 것으로 증명할 수 없습니다. [[incomplete-sets-of-boolean-operations|완전하지 않은 연산의 집합]]은 만들 수 있는 모든 함수에 남는 성질을 찾아 이것을 증명합니다. 만드는 쪽과 막는 쪽을 합치면 답이 깔끔해집니다. 변수가 둘인 연산 가운데 [[single-complete-binary-operations|혼자서 완전한 것은 NAND와 NOR 둘뿐]]입니다.
