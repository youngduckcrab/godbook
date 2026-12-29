---
title: 브루하트 순서의 올림 성질
title_en: The Lifting Property of the Bruhat Order
aliases: [올림 성질, 들어올림 성질, Z 성질, 브루하트 순서와 생성원의 곱, lifting property, lifting property of the Bruhat order, property Z]
kind: lemma
field: group-theory
msc: ["20F55", "06A07"]
level: undergrad
summary: "브루하트 순서에서 작은 원소 y에 생성원을 곱하면 길어지고 큰 원소 w에 곱하면 짧아질 때, y는 짧아진 w보다도 작고 길어진 y도 w보다 작다. 이것으로 두 원소를 견주는 일을 생성원을 곱한 원소끼리 견주는 일로 바꾼다. 왼쪽 곱과 오른쪽 곱에서 모두 성립한다."
requires: [set, well-ordering-principle, partial-order, coxeter-system, length-and-positive-roots, reflections-and-strong-exchange, exchange-and-deletion-conditions, symmetric-group-as-a-coxeter-group, bruhat-order]
proof: full
sources:
  - ref: lusztig-hecke-algebras-unequal-parameters
    loc: "2 Partial order on W, Lemma 2.3, p.20–21; Corollary 2.5, p.21–22"
    checked: original
    note: "(4)의 (ii)가 출처의 Lemma 2.3 이고, (3)의 (i)과 (ii)가 Corollary 2.5 의 (a)와 (b)이다. (2)의 두 결론은 출처에서는 2.5 의 (b)와 (a)의 한 경우이다. 출처는 2.3 을 길이의 차에 대한 귀납으로 보이고 2.5 를 부분낱말로 쓰는 Proposition 2.4 에서 끌어낸다. 이 항목은 오르는 길에서 방향이 바뀌는 자리를 골라 (2)를 보이고, (3)을 (2)에서 바로 끌어낸다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 단원을 끝까지 읽고, 증명의 단계와 예의 수(길이의 분포, 위수, 번갈은 합)를 다시 셈했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콕세터 계는 [[coxeter-system|콕세터 계]], 낱말과 길이 $\operatorname{len}$은 [[length-and-positive-roots|길이와 뒤집히는 양근]], 한 칸 오르는 것 $y \to w$와 오르는 길, 순서 $\sqsubseteq$는 [[bruhat-order|브루하트 순서]]의 것이다. $(W; s_1, \dots, s_n)$은 콕세터 계이고, $s$는 $s_1, \dots, s_n$ 가운데 하나이다.

$\operatorname{len}(sw)$는 $\operatorname{len}(w) + 1$이거나 $\operatorname{len}(w) - 1$이다. 앞의 경우에 $s$가 $w$를 **늘인다**고 하고, 뒤의 경우에 $s$가 $w$를 **줄인다**고 한다. $s$가 $w$를 늘이는 것은 정확히 $s$가 $sw$를 줄일 때이다.

다음이 성립한다. $y, w \in W$이다.

1. (한 칸과 생성원) $y \to w$라 하자.
   - (i) $s$가 $y$를 늘이고 $w$를 줄이면 $sy = w$이다.
   - (ii) $s$가 $y$와 $w$를 둘 다 늘이거나 둘 다 줄이면 $sy \to sw$이다.
2. (**올림 성질**) $y \sqsubseteq w$이고 $s$가 $y$를 늘이고 $w$를 줄이면 $y \sqsubseteq sw$이고 $sy \sqsubseteq w$이다.
3. (한쪽에만 곱하기)
   - (i) $s$가 $w$를 줄이면, $y \sqsubseteq w$인 것은 정확히 $sy \sqsubseteq w$일 때이다.
   - (ii) $s$가 $y$를 늘이면, $y \sqsubseteq w$인 것은 정확히 $y \sqsubseteq sw$일 때이다.
4. (양쪽에 곱하기)
   - (i) $s$가 $y$와 $w$를 둘 다 늘이거나 둘 다 줄이면, $y \sqsubseteq w$인 것은 정확히 $sy \sqsubseteq sw$일 때이다.
   - (ii) $s$가 $w$를 늘이고 $y \sqsubseteq w$이면 $sy \sqsubseteq sw$이다.
5. (오른쪽 곱) $sy$, $sw$를 $ys$, $ws$로 바꾸고, 늘이고 줄이는 것을 $\operatorname{len}(ys)$, $\operatorname{len}(ws)$로 정해도 (1)–(4)가 성립한다.
:::

:::english
Let $(W;s_1,\dots,s_n)$ be a Coxeter system with length function $\operatorname{len}$ and Bruhat order $\sqsubseteq$, and let $s$ be one of $s_1,\dots,s_n$. We say that $s$ lengthens $w$ if $\operatorname{len}(sw)=\operatorname{len}(w)+1$ and that $s$ shortens $w$ if $\operatorname{len}(sw)=\operatorname{len}(w)-1$; exactly one of these holds, and $s$ lengthens $w$ if and only if $s$ shortens $sw$. The following hold for $y,w\in W$.

1. Let $y\to w$. (i) If $s$ lengthens $y$ and shortens $w$, then $sy=w$. (ii) If $s$ lengthens both $y$ and $w$, or shortens both, then $sy\to sw$.
2. (**Lifting property**) If $y\sqsubseteq w$ and $s$ lengthens $y$ and shortens $w$, then $y\sqsubseteq sw$ and $sy\sqsubseteq w$.
3. (i) If $s$ shortens $w$, then $y\sqsubseteq w$ if and only if $sy\sqsubseteq w$. (ii) If $s$ lengthens $y$, then $y\sqsubseteq w$ if and only if $y\sqsubseteq sw$.
4. (i) If $s$ lengthens both $y$ and $w$, or shortens both, then $y\sqsubseteq w$ if and only if $sy\sqsubseteq sw$. (ii) If $s$ lengthens $w$ and $y\sqsubseteq w$, then $sy\sqsubseteq sw$.
5. (1)–(4) remain true if $sy$, $sw$ are replaced by $ys$, $ws$ and lengthening and shortening are defined by $\operatorname{len}(ys)$, $\operatorname{len}(ws)$.
:::

## 직관

브루하트 순서의 정의는 '길이 있다'는 말이어서, 길이 없다는 것을 보이기가 어렵습니다. 올림 성질은 두 원소의 비교를 더 짧은 원소들의 비교로 바꾸어 줍니다. $s$가 $w$를 줄인다고 합시다. $y$를 $w$와 견주고 싶을 때, $s$가 $y$도 줄이면 둘을 함께 줄여 $sy$와 $sw$를 견주고, $s$가 $y$를 늘이면 $w$만 줄여 $y$와 $sw$를 견주면 됩니다. 어느 쪽이든 오른쪽 원소가 짧아지므로, 되풀이하면 $1$과 견주는 데에 이릅니다.

그림으로는 네 원소 $y, sy, sw, w$가 만드는 사각형입니다. $y$가 맨 아래, $w$가 맨 위에 있고 $sy$와 $sw$는 그 사이에 있습니다. 맨 아래에서 맨 위로 가는 길이 있으면, 사각형의 두 옆변을 따라가는 길도 있다는 것이 올림 성질입니다.

## 증명

:::idea
$y$에서 $w$까지 오르는 길을 따라가며 $s$가 늘이는지 줄이는지 적어 봅니다. 늘이는 것에서 줄이는 것으로 바뀌는 칸은 (1)에 의해 $s$를 곱하는 칸입니다. 그 칸을 빼고 나머지 길을 $s$로 옮기면 새 길이 나옵니다.
:::

:::hint
(1)의 (i)에서는 $w$의 가장 짧은 낱말을 $s$로 시작하는 것으로 고르고 강한 교환을 씁니다.
:::

:::hint
(2)의 $y \sqsubseteq sw$는 $s$가 늘이는 마지막 자리를, $sy \sqsubseteq w$는 $s$가 줄이는 첫 자리를 봅니다.
:::

:::proof
$\operatorname{len}(sw)$에 관한 첫 문장은 길이와 뒤집히는 양근의 (1)의 (iii)이고, $s(sw) = w$이므로 $s$가 $w$를 늘이는 것과 $sw$를 줄이는 것은 같은 말이다. 브루하트 순서의 (1)의 (iii)에 의해 $s$가 $w$를 늘이면 $w \to sw$이고, 줄이면 $sw \to w$이다. 이것을 (가)라 하자.

**(1)** (i) $k = \operatorname{len}(w)$라 하고 $s = s_i$라 하자. $s$가 $w$를 줄이므로 첫 글자가 $i$인 $w$의 가장 짧은 낱말 $i\,i_2 \cdots i_k$가 있다([[exchange-and-deletion-conditions|교환 조건과 삭제 조건]]의 (4)). $t = y^{-1}w$는 반사이고 $t^2 = 1$이므로 $y = wt$이며, $\operatorname{len}(wt) = k - 1 < \operatorname{len}(w)$이다. 강한 교환([[reflections-and-strong-exchange|콕세터 계의 반사와 강한 교환]]의 (3))에 의해 $y$는 이 낱말에서 글자 하나를 지운 낱말의 곱이다. 지운 글자가 첫 글자가 아니라면 $y = su$이고 $u$는 길이가 $k - 2$인 낱말의 곱이므로 $\operatorname{len}(sy) = \operatorname{len}(u) \le k - 2 < \operatorname{len}(y)$가 되어, $s$가 $y$를 늘인다는 것에 어긋난다. 따라서 지운 글자는 첫 글자이고 $y = s_{i_2} \cdots s_{i_k} = sw$, 곧 $sy = w$이다.

(ii) $(sy)^{-1}(sw) = y^{-1}w \in T$이다. $\operatorname{len}(sy)$와 $\operatorname{len}(sw)$는 $\operatorname{len}(y)$와 $\operatorname{len}(w)$에 둘 다 $1$을 더하거나 둘 다 $1$을 뺀 것이므로 $\operatorname{len}(sw) = \operatorname{len}(sy) + 1$이다.

**(2)** $y = y_0 \to y_1 \to \cdots \to y_r = w$를 오르는 길이라 하자. $s$는 $y_0$을 늘이고 $y_r$을 줄이므로 $r \ge 1$이다.

$s$가 $y_j$를 늘이는 $j$ 가운데 가장 큰 것을 $p$라 하자. $p < r$이고 $s$는 $y_{p+1}, \dots, y_r$을 모두 줄인다. (1)의 (i)에 의해 $sy_p = y_{p+1}$, 곧 $sy_{p+1} = y_p$이고, (1)의 (ii)에 의해 $sy_{p+1} \to sy_{p+2} \to \cdots \to sy_r$이다. 따라서
$$
y \sqsubseteq y_p = sy_{p+1} \sqsubseteq sy_r = sw
$$
이다.

$s$가 $y_j$를 줄이는 $j$ 가운데 가장 작은 것을 $q$라 하자. $q \ge 1$이고 $s$는 $y_0, \dots, y_{q-1}$을 모두 늘인다. 같은 방법으로 $sy_0 \to \cdots \to sy_{q-1}$이고 $sy_{q-1} = y_q$이므로
$$
sy = sy_0 \sqsubseteq sy_{q-1} = y_q \sqsubseteq w
$$
이다.

**(3)** (i) $s$가 $w$를 줄인다고 하자. $s$가 $y$를 늘이는 경우에, $y \sqsubseteq w$이면 (2)에 의해 $sy \sqsubseteq w$이고, $sy \sqsubseteq w$이면 (가)에 의해 $y \sqsubseteq sy \sqsubseteq w$이다. $s$가 $y$를 줄이는 경우에는 $s$가 $sy$를 늘이므로, 앞의 경우를 $y$ 대신 $sy$에 쓰면 $sy \sqsubseteq w$인 것은 정확히 $s(sy) = y \sqsubseteq w$일 때이다.

(ii) $s$가 $y$를 늘인다고 하자. $s$가 $w$를 줄이는 경우에, $y \sqsubseteq w$이면 (2)에 의해 $y \sqsubseteq sw$이고, $y \sqsubseteq sw$이면 (가)에 의해 $y \sqsubseteq sw \sqsubseteq w$이다. $s$가 $w$를 늘이는 경우에는 $s$가 $sw$를 줄이므로, 앞의 경우를 $w$ 대신 $sw$에 쓰면 된다.

**(4)** (i) $s$가 둘 다 줄인다고 하자. (3)의 (i)에 의해 $y \sqsubseteq w$인 것은 정확히 $sy \sqsubseteq w$일 때이다. $s$는 $sy$를 늘이므로 (3)의 (ii)를 $sy$와 $w$에 쓰면, 이것은 정확히 $sy \sqsubseteq sw$일 때이다. $s$가 둘 다 늘이면 $s$가 $sy$와 $sw$를 둘 다 줄이므로, 방금 보인 것을 $sy$와 $sw$에 쓴다.

(ii) $s$가 $w$를 늘이고 $y \sqsubseteq w$라 하자. (가)에 의해 $y \sqsubseteq w \sqsubseteq sw$이다. $s$는 $sw$를 줄이므로 (3)의 (i)을 $y$와 $sw$에 쓰면 $sy \sqsubseteq sw$이다.

**(5)** $(ys)^{-1} = sy^{-1}$이고 역원을 잡아도 길이가 같으므로, $\operatorname{len}(ys) > \operatorname{len}(y)$인 것은 $s$가 $y^{-1}$을 늘이는 것과 같다. $y \to w$, $y \sqsubseteq w$인 것은 각각 $y^{-1} \to w^{-1}$, $y^{-1} \sqsubseteq w^{-1}$인 것과 같다(브루하트 순서의 (1)의 (ii)와 (3)). 따라서 $y^{-1}$과 $w^{-1}$에 대한 (1)–(4)에서 모든 원소의 역원을 잡으면 된다.
:::

## 예시와 반례

:::example[비교를 짧은 원소로 내리기]
[[symmetric-group-as-a-coxeter-group|콕세터 군으로 본 대칭군]]의 $S_4$에서 $w = s_2s_1s_3s_2$, $y = s_1s_3$을 견주어 봅시다. $s = s_2$는 $w$를 줄여 $sw = s_1s_3s_2$로 만들고, $y$는 늘여 $s_2s_1s_3$으로 만듭니다. $y = s_1s_3$은 $s_1s_3s_2$의 가장 짧은 낱말의 앞부분이므로 $y \sqsubseteq sw$이고, (3)의 (ii)에 의해 $y \sqsubseteq w$입니다. 그러면 (2)에 의해 $sy = s_2s_1s_3 \sqsubseteq w$이기도 합니다.
:::

:::example[아래에 없다는 것 보이기]
같은 $S_4$에서 $s_3 \sqsubseteq s_1s_2$인지 봅시다. $s_1$은 $s_1s_2$를 줄여 $s_2$로 만들고, $s_3$은 $s_1s_3$으로 늘입니다. (3)의 (ii)에 의해 $s_3 \sqsubseteq s_1s_2$인 것은 정확히 $s_3 \sqsubseteq s_2$일 때인데, 길이가 같은 서로 다른 두 원소이므로 그렇지 않습니다.
:::

:::counterexample[한쪽만 늘이는 경우의 양쪽 곱]
(4)의 (i)은 $s$가 하나는 늘이고 하나는 줄일 때 틀릴 수 있습니다. $y = 1$, $w = s$이면 $y \sqsubseteq w$이지만 $sy = s$이고 $sw = 1$이므로 $sy \sqsubseteq sw$가 아닙니다. $y = s$, $w = 1$이면 $sy = 1 \sqsubseteq s = sw$이지만 $y \sqsubseteq w$가 아닙니다. 뒤의 것은 (4)의 (ii)를 거꾸로 쓸 수 없다는 예이기도 합니다.
:::

:::counterexample[늘인다는 조건을 뺀 올림]
(2)에서 $s$가 $y$를 늘인다는 조건을 빼면 $y \sqsubseteq sw$가 틀릴 수 있습니다. $y = w = s$이면 $y \sqsubseteq w$이고 $s$가 $w$를 줄이지만, $sw = 1$이므로 $y \sqsubseteq sw$가 아닙니다.
:::

## 확인 질문

:::check[$y \sqsubseteq w$이면 $sy \sqsubseteq w$이거나 $sy \sqsubseteq sw$인가?]
그렇습니다. $s$가 $w$를 줄이면 (3)의 (i)에 의해 $sy \sqsubseteq w$이고, $s$가 $w$를 늘이면 (4)의 (ii)에 의해 $sy \sqsubseteq sw$입니다.
:::

:::check[$y \to w$이고 $s$가 $y$를 줄이고 $w$를 늘이면 $sy$와 $sw$의 길이는 얼마나 다른가?]
$3$만큼 다릅니다. $\operatorname{len}(sy) = \operatorname{len}(y) - 1$이고 $\operatorname{len}(sw) = \operatorname{len}(w) + 1 = \operatorname{len}(y) + 2$입니다. 그래서 $sy \to sw$는 아니지만, $sy \to y \to w \to sw$이므로 $sy \sqsubseteq sw$입니다.
:::
