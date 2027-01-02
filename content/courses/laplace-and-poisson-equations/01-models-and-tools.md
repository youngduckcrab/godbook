---
title: 모형과 도구
summary: "매개변수가 있는 적분, 구면 평균과 극좌표, 공 위의 발산 정리를 마련하고 정상 상태의 온도와 퍼텐셜이 라플라스 방정식과 푸아송 방정식을 만족하는 까닭을 본다. 이어 경계가 매끄러운 영역에서 경계 위의 적분과 그린 항등식을 세우고, 디리클레, 노이만, 로뱅, 혼합 경계 조건이 해를 얼마나 정하는지 증명한다."
concepts: [parameter-integrals-over-open-sets, spherical-mean-in-rn, polar-coordinates-in-rn, divergence-theorem-on-balls-in-rn, steady-state-models, bounded-domain-with-smooth-boundary, surface-integral-on-a-smooth-boundary, divergence-theorem-on-smooth-domains, boundary-value-problems-for-the-laplacian]
---

온도를 재는 두 방법이 있습니다. 한 점에 온도계를 놓거나, 그 점을 둘러싼 공의 겉면에서 온도의 평균을 냅니다. 난로가 없고 열전도율이 어디서나 같으며 온도가 더 변하지 않는 방에서는, 그 공이 방 안에 있기만 하면 두 값이 같습니다. 이 단원은 이 말을 여러 차원에서 식으로 적고 증명할 도구를 갖춘 다음, 공이 아닌 영역으로 넘어갑니다.

앞의 네 항목은 공에서 쓰는 계산법입니다. [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]은 적분 기호 안에서 미분해도 되는 조건을 정합니다. 해를 적분으로 적은 뒤 방정식에 넣어 확인할 때마다 이것을 씁니다. [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]은 공 위의 적분을 빌려 구면에서의 평균을 정의하고, [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]은 공 위의 적분을 반지름마다의 구면 평균으로 나눕니다. 거리의 거듭제곱이 원점이나 먼 곳에서 적분가능한지가 여기서 정해집니다. [[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]는 공을 나가는 양을 안에서 생긴 양으로 바꾸고, 그 결과로 조화함수의 평균값 성질을 모든 차원에서 얻습니다.

[[steady-state-models|정상 상태의 모형]]에서 방정식이 나옵니다. 모든 공에서 생긴 양과 나간 양이 같다는 것과 흐름이 기울기에 비례한다는 것, 이 두 가정이 푸아송 방정식을 줍니다. 둘은 물질에 대한 가정입니다. 그것을 받아들인 뒤에 무엇이 증명되는지를 나누어 읽으면 좋습니다.

방은 대개 공 모양이 아닙니다. [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]은 이 강의에서 일반 영역이라고 부를 것을 정합니다. 영역을 함수 하나의 부등식 $G > 0$으로 적을 수 있고, 경계의 모든 점에 같은 크기의 공을 안팎으로 붙일 수 있습니다. [[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]은 경계 위의 적분을 정하고, 그것이 경계를 따라 있는 얇은 층에서의 적분의 극한임을 보입니다. 이 사실로 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]을 증명합니다. 벡터장의 도함수가 경계까지 연속이 아니어도 되는 꼴이라서, 안쪽에서만 두 번 미분할 수 있는 해에도 쓸 수 있습니다. 이 세 항목의 증명은 길므로 처음에는 진술과 예를 먼저 읽고 넘어가도 됩니다.

마지막으로 [[boundary-value-problems-for-the-laplacian|경계 조건의 종류와 유일성]]은 경계에서 무엇을 정해 주어야 문제가 되는지를 정리합니다. 경계의 온도를 정하면 해는 많아야 하나입니다. 지나가는 열의 양을 정하면 안에서 생기는 양과 맞아야 해가 있을 수 있고, 있더라도 영역의 연결 성분마다 상수만큼 정해지지 않습니다. 해가 많아야 하나라는 것과 해가 있다는 것은 다른 물음이고, 여기서 답하는 것은 앞의 것입니다.
