---
title: 반사 함자
summary: 퀴버의 싱크에서 화살표를 모두 뒤집으면서 표현도 함께 옮기는 반사 함자를 정의한다. 이 조작은 그 꼭짓점의 단순표현 하나만 없애고 나머지 직기약 표현과 사상의 공간을 그대로 보존하며, 차원벡터를 꼭짓점의 반사로 옮긴다. 싱크를 따라 되풀이해 직기약 표현을 단순표현까지 내리고, 거꾸로 되짚어 표현을 만든다.
concepts:
  - sinks-sources-and-admissible-orderings
  - reflection-functor
  - reflection-functors-are-almost-inverse
  - reflection-functors-and-indecomposables
  - reflection-functors-preserve-hom
  - coxeter-functors
  - reflection-functor-examples
---

앞 단원에서는 꼭짓점마다 정수를 놓은 벡터를 반사했습니다. 이 단원에서는 표현 자체를 반사합니다. 벡터의 반사는 한 꼭짓점의 수를 이웃의 합에서 자신을 뺀 수로 고치는 일이었습니다. 표현에서 이웃의 공간을 모두 모으고 거기서 자신을 "뺀다"는 것은 무엇일까요? 싱크에서는 들어오는 사상을 더한 사상의 핵을 잡는 일이고, 소스에서는 나가는 사상을 모은 사상의 상으로 나누는 일입니다.

먼저 [[sinks-sources-and-admissible-orderings|뒤집는 순서]]를 정합니다. 싱크에서 뒤집으면 그 꼭짓점은 소스가 되고 새 싱크가 생깁니다. 방향 있는 순환이 없는 퀴버에서는 모든 꼭짓점을 한 번씩 이렇게 거칠 수 있고, 한 바퀴를 돌면 처음의 퀴버로 돌아옵니다.

[[reflection-functor|반사 함자]]는 한 꼭짓점의 공간만 바꾸고 사상도 함께 옮깁니다. 한 번 반사하고 되돌리면 [[reflection-functors-are-almost-inverse|거의 처음으로 돌아옵니다]]. 잃는 것은 그 꼭짓점에 홀로 놓여 있던 단순표현뿐입니다. 그래서 더 나뉘지 않는 표현에 대해서는 일이 간단해집니다. [[reflection-functors-and-indecomposables|직기약 표현]]은 그 단순표현 자신이면 사라지고, 아니면 아무것도 잃지 않은 채 직기약 표현으로 갑니다. 어느 쪽인지는 차원벡터를 반사해 음수가 나오는지로 알 수 있습니다. [[reflection-functors-preserve-hom|사상의 공간]]도, 앞에서 정한 $\operatorname{Ext}^1_Q$의 차원도 그대로 옮겨집니다.

이것을 되풀이하면 힘이 생깁니다. 차원벡터를 싱크를 따라 반사해 가다가 단위벡터에 이르면, 그 자리의 표현은 단순표현입니다. 되짚어 오면 처음의 표현이 나오므로, 그런 표현은 차원벡터만으로 정해집니다. 한 바퀴를 묶은 것이 [[coxeter-functors|콕세터 함자]]입니다. 한 바퀴를 도는 동안 사라지는 직기약 표현은 꼭짓점마다의 사영표현이고, 거꾸로 돌 때 사라지는 것은 단사표현입니다. 되짚는 계산을 행렬로 하는 방법이 [[reflection-functor-examples|반사 함자로 표현 만들기]]입니다.

앞 단원에서 딘킨 퀴버의 양근은 반사를 되풀이하면 단위벡터에 이른다는 것을 보았습니다. 그 산술과 이 단원의 반사 함자를 합치면 딘킨 퀴버의 직기약 표현과 양근이 하나씩 짝을 이룬다는 것이 됩니다.
