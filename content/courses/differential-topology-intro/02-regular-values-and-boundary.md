---
title: 정칙값과 경계가 있는 다양체
summary: 정칙값의 역상이 다양체라는 정리를 증명하고, 경계가 있는 다양체와 그 접공간, 바깥쪽 벡터를 정의해 같은 정리를 경계가 있는 경우로 넓힌다. 차원이 같을 때 역상의 개수가 국소 상수임을 보이고 직교군과 원환면이 다양체임을 확인한다.
concepts: [regular-value-of-a-smooth-map, immersions-and-embeddings, preimage-of-a-regular-value, manifold-with-boundary, preimage-in-a-manifold-with-boundary, components-of-a-manifold, counting-preimages-of-regular-values, preimage-examples]
---

다양체 사이의 매끄러운 사상을 이해하는 첫걸음은 미분이 전사인 곳과 단사인 곳을 가려내는 일입니다. 미분이 전사인 점이 [[regular-value-of-a-smooth-map|정칙점]]이고, 그 근방에서 사상은 앞의 좌표 몇 개를 읽는 사상처럼 보입니다. 미분이 점마다 단사인 사상은 [[immersions-and-embeddings|잠김]]이고, 상 위로의 위상동형사상이기까지 하면 매장입니다. 매장은 다양체를 다른 다양체 안에 그대로 넣습니다. 단사인 잠김이 매장이 되지 못하는 예를 보면 두 말을 나누는 까닭을 알 수 있습니다.

정칙점 근방의 꼴에서 바로 나오는 것이 [[preimage-of-a-regular-value|정칙값의 역상]]에 대한 정리입니다. 방정식 $f(x) = y$의 해집합은 $y$가 정칙값이면 다양체이고, 차원은 두 다양체의 차원의 차이며, 접공간은 미분의 핵입니다. 앞 단원에서 방정식으로 다양체를 잘라 내던 방법이 굽은 다양체 위에서도 통하게 된 것입니다.

닫힌 공이나 닫힌구간처럼 가장자리가 있는 집합은 다양체가 아니지만 자주 필요합니다. [[manifold-with-boundary|경계가 있는 다양체]]는 이런 집합까지 다루는 말입니다. 경계점에서는 떠날 수 있는 방향과 없는 방향이 나뉘고, 이것이 안쪽 벡터와 바깥쪽 벡터입니다. 여기서의 경계 $\operatorname{bdry} M$은 위상 경계 $\partial M$과 다른 것이므로 주의해서 읽으세요. [[preimage-in-a-manifold-with-boundary|경계가 있을 때 정칙값의 역상]]은 경계로 제한한 사상에서도 정칙값이라는 조건을 더하면 같은 정리가 성립한다고 말합니다.

나머지는 역상을 세는 준비와 예입니다. [[components-of-a-manifold|다양체의 연결 성분]]은 그 자신이 다양체이고, 콤팩트이면 유한 개뿐입니다. 정의역이 콤팩트이고 두 다양체의 차원이 같으면 정칙값의 역상은 유한집합이고, [[counting-preimages-of-regular-values|역상의 개수]]는 정칙값을 조금 움직여도 바뀌지 않습니다. 끝으로 [[preimage-examples|직교군과 원환면]]을 정칙값의 역상으로 얻습니다. 직교군의 차원을 셀 때 대칭행렬의 서로 다른 성분만 세는 까닭을 눈여겨보세요.
