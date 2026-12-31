---
title: 열대 행렬과 최단 경로
summary: 열대 연산으로 행렬을 곱하면 거듭제곱의 성분이 유향그래프의 걸음의 무게 가운데 가장 작은 것이 된다. 이것으로 최단 경로를 구하고, 열대 고윳값이 최소 순환 평균 하나뿐임을 보이고, 유한집합 위의 거리를 멱등인 열대 행렬로 읽는다.
concepts:
  - tropical-matrix
  - tropical-matrix-powers-and-walks
  - kleene-star-of-a-tropical-matrix
  - tropical-eigenvalue
  - tropical-eigenvectors
  - metrics-as-idempotent-tropical-matrices
---

여러 도시 사이의 요금표가 있을 때 한 도시에서 다른 도시까지 가장 싸게 가는 값은 얼마일까요? 이 물음은 [[tropical-semiring|열대 반환]]의 연산으로 행렬을 곱하는 일과 같습니다. 이 단원은 행렬의 곱셈에서 더하기를 최솟값으로, 곱하기를 더하기로 바꾸었을 때 무엇이 나오는지를 봅니다.

[[tropical-matrix|열대 행렬]]의 곱셈은 결합법칙과 분배법칙을 그대로 지킵니다. 뺄셈이 없는 대신 순서가 있고, 곱셈은 순서를 지킵니다. 행렬마다 유향그래프를 하나 대응시키면 [[tropical-matrix-powers-and-walks|거듭제곱의 성분은 걸음의 무게의 최솟값]]이 됩니다. 이 항목에는 걸음에서 한 바퀴 도는 부분을 떼어 내는 방법도 있습니다. 단원의 나머지 증명은 이 방법을 되풀이해 씁니다.

한 바퀴 도는 비용이 음수가 아니면 멀리 돌아갈 까닭이 없습니다. 그래서 유한 개의 거듭제곱만 모으면 모든 최단 경로의 표가 나오고, 이 표가 [[kleene-star-of-a-tropical-matrix|클레이니 별]]입니다. 이 표는 $x = (A \odot x) \oplus b$ 꼴의 방정식도 풉니다.

한 바퀴의 평균 비용을 보면 고윳값이 나옵니다. [[tropical-eigenvalue|열대 고윳값]]은 순환의 무게를 길이로 나눈 값 가운데 가장 작은 것이고, 강하게 연결된 행렬에서는 이것 하나뿐입니다. 그 값이 나오는 순환 위의 꼭짓점들이 [[tropical-eigenvectors|열대 고유벡터 전체]]를 만들어 냅니다. 행렬식이나 특성다항식 없이 고윳값을 얻는다는 점이 보통의 선형대수와 크게 다릅니다.

같은 말로 거리를 다시 볼 수도 있습니다. [[metrics-as-idempotent-tropical-matrices|거리와 열대 멱등 행렬]]은 삼각부등식이 $D \odot D = D$라는 등식 하나와 같다는 것을 보입니다. 나무에서 나오는 거리를 다룰 때 이 관점이 다시 도움이 됩니다.
