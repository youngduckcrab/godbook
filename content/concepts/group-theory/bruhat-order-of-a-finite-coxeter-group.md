---
title: 유한 콕세터 군의 브루하트 순서
title_en: The Bruhat Order of a Finite Coxeter Group
aliases: [유한 콕세터 군의 브루하트 순서의 대칭, 브루하트 순서와 가장 긴 원소, 브루하트 순서의 최댓값, 매개 부분군의 브루하트 순서, Bruhat order and the longest element, Bruhat order on a parabolic subgroup]
kind: theorem
field: group-theory
msc: ["20F55", "06A07"]
level: undergrad
summary: "유한 콕세터 군에서는 가장 긴 원소가 브루하트 순서의 가장 큰 원소이고, 가장 긴 원소를 곱하면 순서가 뒤집힌다. 매개 부분군에서 따로 정한 순서는 전체의 순서를 제한한 것이고, 매개 부분군의 원소보다 작은 원소는 모두 그 부분군에 속한다."
requires: [set, partial-order, coxeter-system, length-and-positive-roots, reflections-and-strong-exchange, matsumoto-theorem, standard-parabolic-subgroup, longest-element-of-a-coxeter-group, bruhat-order, bruhat-subword-property, symmetric-group-as-a-coxeter-group]
proof: full
sources:
  - ref: lusztig-hecke-algebras-unequal-parameters
    loc: "9 9.6, Lemma 9.8, p.40; 11 The longest element, 11.2, p.50, Lemma 11.3, p.50–51"
    checked: original
    note: "(1)의 앞부분은 11.2 에 있고, (3)에서 매개 부분군의 순서가 전체의 순서를 제한한 것이라는 부분은 9.6 에 있고, (2)의 (i)–(iii)이 Lemma 11.3 의 (a)이다. 출처의 11.3 (a)의 증명도 이 항목처럼 한 칸짜리에서 길이의 차와 반사를 확인하는 것이다. 9.8 의 (a)는 무한한 매개 부분군의 잉여류에 길이가 가장 긴 원소가 없다는 것까지 담는다. 반례 '무한군의 가장 큰 원소'에서 쓰는 사실과 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 단원을 끝까지 읽고, 증명의 단계와 예의 수(길이의 분포, 위수, 번갈은 합)를 다시 셈했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콕세터 계는 [[coxeter-system|콕세터 계]], 길이 $\operatorname{len}$과 낱말은 [[length-and-positive-roots|길이와 뒤집히는 양근]], 순서 $\sqsubseteq$는 [[bruhat-order|브루하트 순서]], 가장 긴 원소 $w_0$은 [[longest-element-of-a-coxeter-group|콕세터 군의 가장 긴 원소]], $W_I$는 [[standard-parabolic-subgroup|표준 매개 부분군]]의 것이다. $n$은 $0$ 이상인 정수이고 $(W; s_1, \dots, s_n)$은 크기가 $n$인 콕세터 행렬의 콕세터 계이다. $y, w \in W$이고 $I \subseteq \{1, \dots, n\}$이다.

다음이 성립한다.

1. (**가장 큰 원소**) $W$가 유한군이면 모든 $w \in W$에서 $w \sqsubseteq w_0$이다. $w_0 \sqsubseteq w$이면 $w = w_0$이다.
2. (**순서를 뒤집는다**) $W$가 유한군이면 다음 네 조건은 서로 동치이다.
   - (i) $y \sqsubseteq w$
   - (ii) $w_0w \sqsubseteq w_0y$
   - (iii) $ww_0 \sqsubseteq yw_0$
   - (iv) $w_0yw_0 \sqsubseteq w_0ww_0$
3. (**매개 부분군의 순서**) $W$가 무한군이어도 된다. $w \in W_I$이고 $y \sqsubseteq w$이면 $y \in W_I$이다. $y, w \in W_I$이면, 표준 매개 부분군의 (1)의 콕세터 계로 본 $W_I$의 브루하트 순서에서 $y$가 $w$보다 작거나 같은 것은 정확히 $W$에서 $y \sqsubseteq w$일 때이다.
4. (매개 부분군의 가장 긴 원소) $W_I$가 유한군이고 $w_I$가 그 콕세터 계의 가장 긴 원소이면 $\{y \in W : y \sqsubseteq w_I\} = W_I$이다.
:::

:::english
Let $(W;s_1,\dots,s_n)$ be a Coxeter system with $n\ge0$, length function $\operatorname{len}$ and Bruhat order $\sqsubseteq$, let $y,w\in W$ and $I\subseteq\{1,\dots,n\}$. If $W$ is finite, $w_0$ denotes its longest element. The following hold.

1. (**Greatest element**) If $W$ is finite, then $w\sqsubseteq w_0$ for all $w\in W$. If $w_0\sqsubseteq w$, then $w=w_0$.
2. (**Order reversal**) If $W$ is finite, the following are equivalent: (i) $y\sqsubseteq w$; (ii) $w_0w\sqsubseteq w_0y$; (iii) $ww_0\sqsubseteq yw_0$; (iv) $w_0yw_0\sqsubseteq w_0ww_0$.
3. (**Parabolic subgroups**) Here $W$ may be infinite. If $w\in W_I$ and $y\sqsubseteq w$, then $y\in W_I$. For $y,w\in W_I$, $y$ is less than or equal to $w$ in the Bruhat order of the Coxeter system $W_I$ if and only if $y\sqsubseteq w$ in $W$.
4. If $W_I$ is finite with longest element $w_I$, then $\{y\in W:y\sqsubseteq w_I\}=W_I$.
:::

## 직관

브루하트 순서의 그림을 그리면 맨 아래에 $1$이 있습니다. 무한군에서는 그림이 위로 끝없이 자라지만, 유한군에서는 맨 위에 한 점이 있고 그것이 가장 긴 원소 $w_0$입니다. $w_0$을 곱하는 것은 이 그림을 위아래로 뒤집는 일입니다. 길이가 $k$인 원소가 길이가 $\operatorname{len}(w_0) - k$인 원소로 가고, 한 칸으로 이어져 있던 두 원소는 여전히 한 칸으로 이어져 있되 위아래가 바뀝니다.

매개 부분군 $W_I$는 이 그림의 아래쪽에 통째로 들어 있습니다. $W_I$에 속하는 원소 아래로 내려가면 $W_I$를 벗어나지 못합니다. 글자를 지우기만 해서는 없던 글자가 생기지 않기 때문입니다.

## 증명

:::idea
$w_0$을 곱하면 반사만큼 다르다는 관계는 그대로이고 길이의 차는 부호만 바뀝니다. 그래서 한 칸이 거꾸로 된 한 칸이 됩니다. 매개 부분군에서는 부분낱말 판정이 두 순서에서 같은 말이 됩니다.
:::

:::hint
$w = yt$이면 $w_0y = (w_0w)t$입니다.
:::

:::hint
(3)에서는 $W_I$의 원소의 가장 짧은 낱말이 $W$에서도 가장 짧다는 것을 씁니다.
:::

:::proof
**(2)** $y \to w$는 브루하트 순서의 한 칸, 곧 $y^{-1}w \in T$이고 $\operatorname{len}(w) = \operatorname{len}(y) + 1$인 것이다. $T$는 [[reflections-and-strong-exchange|콕세터 계의 반사와 강한 교환]]의 반사의 집합이다.

$y \to w$이면 $w_0w \to w_0y$이다. $(w_0w)^{-1}(w_0y) = w^{-1}y = (y^{-1}w)^{-1}$이고 반사의 역원은 자기 자신이므로 이것은 $T$에 속한다. 또 콕세터 군의 가장 긴 원소의 (3)에 의해 $\operatorname{len}(w_0y) - \operatorname{len}(w_0w) = \operatorname{len}(w) - \operatorname{len}(y) = 1$이다.

따라서 $y_0, \dots, y_r$이 $y$에서 $w$까지 오르는 길이면 $w_0y_r, \dots, w_0y_0$은 $w_0w$에서 $w_0y$까지 오르는 길이고, (i)이면 (ii)이다. 이것을 $w_0w$와 $w_0y$에 쓰면 (ii)일 때 $w_0w_0y \sqsubseteq w_0w_0w$이고, $w_0^2 = 1$이므로(콕세터 군의 가장 긴 원소의 (2)) (i)이다.

브루하트 순서의 (3)에 의해 (i)은 $y^{-1} \sqsubseteq w^{-1}$과 동치이고, 방금 보인 것에 의해 이것은 $w_0w^{-1} \sqsubseteq w_0y^{-1}$과 동치이다. $w_0^{-1} = w_0$이므로 양변의 역원은 $ww_0$과 $yw_0$이고, 다시 브루하트 순서의 (3)에 의해 이것은 (iii)과 동치이다. (i)과 (iii)이 동치라는 것을 $w_0w$와 $w_0y$에 쓰면, (ii)는 $w_0yw_0 \sqsubseteq w_0ww_0$, 곧 (iv)와 동치이다.

**(1)** 브루하트 순서의 (4)에 의해 $1 \sqsubseteq w_0w$이다. (2)의 (i)과 (ii)를 $1$과 $w_0w$에 쓰면 $w_0w_0w \sqsubseteq w_0$, 곧 $w \sqsubseteq w_0$이다. $w_0 \sqsubseteq w$이면 $w \sqsubseteq w_0$과 반대칭성에 의해 $w = w_0$이다.

**(3)** $w \in W_I$이고 $y \sqsubseteq w$라 하자. $\operatorname{J}(w)$를 [[matsumoto-theorem|마쓰모토 정리]]의 (4)의 글자의 집합이라 하면, 표준 매개 부분군의 (2)에 의해 $\operatorname{J}(w) \subseteq I$이다. [[bruhat-subword-property|브루하트 순서와 부분낱말]]의 (4)에 의해 $\operatorname{J}(y) \subseteq \operatorname{J}(w) \subseteq I$이므로 다시 표준 매개 부분군의 (2)에 의해 $y \in W_I$이다.

$y, w \in W_I$라 하자. $W_I$의 콕세터 계에서 $w$의 가장 짧은 낱말을 하나 고르고, 그 글자를 $\{1, \dots, n\}$의 번호로 읽은 것을 $\mathbf{w}$라 하자. $W_I$에서 잰 길이와 $W$에서 잰 길이가 같으므로(표준 매개 부분군의 (2)) $\mathbf{w}$는 $W$에서도 $w$의 가장 짧은 낱말이다. 부분낱말 판정(브루하트 순서와 부분낱말의 (1))에 의해, $W_I$의 브루하트 순서에서 $y$가 $w$보다 작거나 같은 것과 $W$에서 $y \sqsubseteq w$인 것은 둘 다 $\mathbf{w}$의 부분낱말 가운데 곱이 $y$인 것이 있다는 것과 동치이다.

**(4)** $y \sqsubseteq w_I$이면 (3)에 의해 $y \in W_I$이다. 거꾸로 $y \in W_I$이면 (1)을 콕세터 계 $W_I$에 써서 $W_I$의 순서에서 $y$가 $w_I$보다 작거나 같고, (3)에 의해 $W$에서도 $y \sqsubseteq w_I$이다.
:::

## 예시와 반례

:::example[원소가 여섯 개인 그림]
[[symmetric-group-as-a-coxeter-group|대칭군의 콕세터 표시]]의 $S_3$의 원소를 길이별로 놓으면 $1$, 그 위에 $s_1$과 $s_2$, 그 위에 $s_1s_2$와 $s_2s_1$, 맨 위에 $w_0 = s_1s_2s_1$입니다. 부분낱말을 보면 $s_1$과 $s_2$는 모두 $s_1s_2$와 $s_2s_1$ 아래에 있으므로, 길이가 이웃한 원소는 모두 이어집니다. $w_0$을 왼쪽에 곱하면 $1$과 $w_0$이 맞바뀌고, $w_0s_1 = s_1s_2$이고 $w_0s_2 = s_2s_1$이므로 가운데 두 층도 맞바뀝니다.
:::

:::example[매개 부분군이 차지하는 자리]
$S_4$에서 $I = \{1, 2\}$이면 $W_I$의 가장 긴 원소는 $s_1s_2s_1$이고, 그 아래의 원소는 정확히 $W_I$의 여섯 원소입니다. $s_1s_2s_1$보다 짧은 원소라도 $s_3$이 들어가는 것은 아래에 있지 않습니다.
:::

:::counterexample[무한군의 가장 큰 원소]
$n = 2$이고 $m(1, 2) = \infty$이면 $W$에는 브루하트 순서에서 가장 큰 원소가 없습니다. 무한군에서는 어떤 원소의 길이도 가장 크지 않은데(콕세터 군의 가장 긴 원소의 (1)), $w$가 가장 큰 원소라면 모든 원소의 길이가 $\operatorname{len}(w)$ 이하여야 하기 때문입니다.
:::

:::counterexample[글자가 모두 나오는 원소]
(4)에서 $w_I$를 글자의 집합이 $I$인 다른 원소로 바꾸면 틀립니다. $S_3$에서 $w = s_1s_2$이면 $\operatorname{J}(w) = \{1, 2\}$이지만 $s_2s_1 \sqsubseteq s_1s_2$가 아닙니다. 길이가 같은 서로 다른 원소이기 때문입니다.
:::

## 확인 질문

:::check[$W$가 유한군이고 $n \ge 1$일 때, $w_0$ 바로 아래, 곧 $y \to w_0$인 원소 $y$는 몇 개인가?]
$n$개입니다. (2)의 증명에서 본 대로 $y \to w_0$인 것은 $1 = w_0w_0 \to w_0y$인 것과 같습니다. $1$에서 한 칸 오른 원소는 길이가 $1$인 원소 $s_1, \dots, s_n$이고 이들은 서로 다르므로, $y$는 $w_0s_1, \dots, w_0s_n$입니다.
:::

:::check[$W$가 유한군이고 $y \sqsubseteq w$이면 $w_0y \sqsubseteq w_0w$인가?]
$y = w$일 때만 그렇습니다. (2)에 의해 $w_0w \sqsubseteq w_0y$이므로, $w_0y \sqsubseteq w_0w$이기도 하면 반대칭성에 의해 $w_0y = w_0w$이고 $y = w$입니다.
:::
