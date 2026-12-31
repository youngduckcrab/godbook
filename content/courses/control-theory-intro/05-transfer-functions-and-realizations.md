---
title: 전달함수와 상태공간 실현
summary: 입력과 출력의 관계만 남긴 전달함수를 배우고, 그 관계에서 상태의 방정식을 되찾는다. 차수가 가장 작은 실현이 좌표변환을 빼면 하나뿐이라는 것을 보이고, 밖에서 본 안정성과 되먹임의 안정성을 판정한다.
concepts:
  - transfer-function
  - impulse-response-and-markov-parameters
  - minimal-realization
  - hankel-rank-and-realizability
  - ho-kalman-algorithm
  - poles-of-a-transfer-function
  - input-output-stability
  - nyquist-criterion
---

지금까지는 상태의 방정식을 알고 시작했습니다. 실제로는 반대인 때가 많습니다. 장치에 입력을 넣고 출력을 재어 보았을 뿐, 안의 상태가 무엇인지는 모릅니다. 이 단원은 밖에서 본 관계만으로 무엇을 알 수 있는지를 묻습니다.

그 관계를 적는 방법이 여럿 있습니다. [[transfer-function|전달함수]]는 유리함수를 성분으로 갖는 행렬이고, [[impulse-response-and-markov-parameters|충격응답과 마르코프 매개변수]]는 짧은 입력에 대한 반응과 그것을 $0$에서 거듭 미분한 값입니다. 이 셋은 같은 정보를 담고 있습니다. 라플라스 변환은 쓰지 않고, 유리함수의 계산과 행렬 지수만으로 다룹니다.

다음 물음은 거꾸로 가는 것입니다. 같은 관계를 내는 계는 많지만, 차수가 가장 작은 것은 제어가능하고 관측가능한 것이며 좌표변환을 빼면 하나뿐입니다. 이것이 [[minimal-realization|최소 실현]]의 정리입니다. 주어진 열이 어떤 계에서 나온 것인지는 [[hankel-rank-and-realizability|한켈 행렬의 계수]]로 알 수 있고, 유한 개의 자료에서 계를 계산해 내는 방법이 [[ho-kalman-algorithm|호–칼만 알고리즘]]입니다.

끝의 세 항목은 안정성으로 돌아옵니다. [[poles-of-a-transfer-function|전달함수의 극]]은 고윳값 가운데 밖에서 보이는 것이고, 유계인 입력이 유계인 출력을 내는지는 극의 실수부로 정해집니다. 이것이 [[input-output-stability|입출력 안정성]]입니다. [[nyquist-criterion|나이퀴스트 판정]]은 되먹임하기 전의 전달함수가 그리는 곡선만 보고 되먹임한 계가 안정한지를 말해 줍니다. 앞 단원에서 센 편각의 변화가 여기서 다시 쓰입니다.

읽는 동안 하나의 계를 정해 놓고 따라가기를 권합니다. 힘을 넣고 자리를 재는 수레나 피보나치 수열처럼 차수가 $2$인 예이면 충분합니다. 같은 계의 전달함수, 마르코프 매개변수, 한켈 행렬을 나란히 적어 보면 세 가지 기록이 어떻게 이어지는지 보입니다.
