---
title: 슈페히트 표현
summary: 글자의 개수가 정해진 단어 위의 순열 표현과 영 부분군을 다루고, 타블로의 열 안정자에 부호를 붙여 더한 선형사상으로 폴리타블로이드와 슈페히트 표현을 만든다. 열 부호 합이 단어의 벡터를 0 으로 보내지 않을 조건에서 지배 순서가 나온다는 것을 보이고, 슈페히트 표현이 대칭군의 기약 표현 전부라는 것을 증명한다.
concepts:
  - young-permutation-representation
  - column-sign-operator
  - basic-lemma-for-tableaux
  - specht-representation
  - specht-subrepresentation-theorem
  - irreducible-representations-of-symmetric-group
  - specht-representation-examples
---

이 단원은 1단원과 함께 유한군의 표현론 강의의 [[permutation-representation|순열 표현과 정칙 표현]], [[subrepresentation|부분표현]], 그 다음 강의의 [[frobenius-reciprocity|프로베니우스 상호법칙]]을 먼저 읽었다고 가정합니다. $n$은 늘 $1$ 이상입니다.

분할 $\lambda$ 하나에서 $S_n$의 기약 표현 하나를 만들고, 이렇게 얻은 것이 전부임을 보이는 것이 목표입니다. 재료는 $\lambda$의 행과 열입니다. [[young-permutation-representation|영 부분군과 순열 표현]]은 행만 씁니다. 글자 $i$가 $\lambda_i$번 나오는 단어 전체 위에 $S_n$이 자리를 옮겨 작용하고, 그 순열 표현이 $M^\lambda$입니다. 이 표현은 크기를 세기 쉽고, 영 부분군이 고정하는 벡터를 세면 기약 표현이 그 안에 몇 번 들어 있는지도 알 수 있습니다.

열은 [[column-sign-operator|행 안정자와 열 안정자, 열 부호 합]]에서 씁니다. 타블로 $t$의 글자를 자기 열 안에서만 옮기는 치환을 모두 모아 부호를 붙여 더하면, 표현공간 위의 선형사상 $\varkappa_t$를 얻습니다. 같은 열의 두 글자를 바꾸어도 변하지 않는 벡터는 $\varkappa_t$로 $0$이 됩니다. 이 사실은 뒤에서 거듭 쓰입니다.

[[basic-lemma-for-tableaux|타블로와 단어의 기본 보조정리]]는 행과 열이 만나는 곳입니다. 단어의 벡터가 $\varkappa_t$로 $0$이 되지 않으려면 $t$의 같은 열에 있는 글자들의 값이 모두 달라야 하고, 이것을 열마다 세면 1단원의 [[dominance-order|지배 순서]]가 나옵니다. 1단원에서 준표준 타블로의 모양이 내용을 지배한다는 것을 보일 때와 세는 방법이 닮았습니다. 모양과 글자의 개수가 같으면 $\varkappa_t$는 $M^\lambda$ 전체를 한 벡터의 상수배로 줄입니다.

그 한 벡터가 [[specht-representation|폴리타블로이드]]이고, 모양이 $\lambda$인 폴리타블로이드 전체가 생성하는 부분표현이 슈페히트 표현 $S^\lambda$입니다. 문헌에서 흔히 쓰는 타블로이드와 이 강의의 단어가 같은 자료라는 것도 여기서 확인합니다.

뒤의 세 항목에서 목표에 이릅니다. [[specht-subrepresentation-theorem|슈페히트 표현과 불변 부분공간의 두 갈래]]는 $M^\lambda$에 내적을 주고, 불변 부분공간은 $S^\lambda$를 통째로 포함하거나 $S^\lambda$와 직교한다는 것을 보입니다. 불변 부분공간에 $\varkappa_t$를 적용해서 $0$이 아닌 것이 나오는지 묻는 짧은 논법입니다. [[irreducible-representations-of-symmetric-group|대칭군의 기약 표현의 분류]]는 여기서 $S^\lambda$가 기약 표현이라는 것을 얻고, 지배 순서로 서로 다른 분할의 $S^\lambda$를 구별한 다음, 분할의 개수와 켤레류의 개수를 견주어 $S_n$의 기약 표현이 이것뿐임을 증명합니다. $M^\mu$ 안에 $S^\lambda$가 들어 있으려면 $\lambda$가 $\mu$를 지배해야 하고 $S^\mu$는 꼭 한 번 들어 있다는 것도 함께 나옵니다.

마지막으로 [[specht-representation-examples|슈페히트 표현의 예]]에서 이미 아는 표현들에 분할로 이름을 붙입니다. 자명한 표현은 $(n)$, 부호 표현은 $(1^n)$, 좌표의 합이 $0$인 벡터 위의 표현은 $(n-1, 1)$입니다. [[character-table-of-s4|S₄ 의 지표표]]의 다섯 줄이 어느 분할의 것인지도 정합니다. 이 단원에서 $S^\lambda$의 차원과 지표는 $n$이 작을 때 이미 아는 지표표와 견주어 알아냅니다.
