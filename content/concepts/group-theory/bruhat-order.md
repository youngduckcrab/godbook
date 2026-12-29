---
title: 브루하트 순서
title_en: The Bruhat Order
aliases: [브루하 순서, 브루아 순서, 강한 브루하트 순서, 슈발레 순서, 브루하트-슈발레 순서, Bruhat order, strong Bruhat order, Bruhat–Chevalley order, Chevalley order]
kind: definition
field: group-theory
msc: ["20F55", "06A07"]
level: undergrad
summary: "콕세터 계의 원소에 반사를 곱해 길이가 1 늘어나는 것을 한 칸 오른다고 하고, 한 칸씩 올라 이를 수 있을 때 작다고 정하면 부분순서가 된다. 이 순서는 역원을 잡는 것과 맞고, 항등원이 가장 작다. 원소의 가장 짧은 낱말을 앞에서부터 읽으면 항등원에서 그 원소까지 한 칸씩 오르는 길이 된다."
requires: [set, relation, mathematical-induction, partial-order, coxeter-system, coxeter-matrix-and-coxeter-group, length-and-positive-roots, reflections-and-strong-exchange, matsumoto-theorem, symmetric-group-as-a-coxeter-group, cycle-permutation]
proof: full
sources:
  - ref: lusztig-hecke-algebras-unequal-parameters
    loc: "2 Partial order on W, 2.1, p.19–20"
    checked: original
    note: "정의는 출처의 것이고, 출처는 y ≤ w 로 쓴다. 출처는 이것이 부분순서이고 역원과 맞으며 길이를 키운다는 것을 증명 없이 적는다. 이 항목의 (2)와 (3)은 그 증명이다."
  - ref: geck-malle-reflection-groups
    loc: "2.2절 Theorem 뒤의 (2)와 그 다음 문단, p.11"
    checked: original
    note: "출처는 가장 짧은 표현 하나의 부분낱말의 곱인 것으로 순서를 정하고 the Bruhat–Chevalley order 라 부른다. 이 항목의 정의와는 다른 정의이다."
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "2.3 Reduced Words and Weak Order, 절의 끝에서 둘째 문단, p.22"
    checked: original
    note: "출처도 가장 짧은 표현의 부분낱말로 순서를 정하고 the Bruhat order (or strong order) 라 부른다. 이 항목의 정의와는 다른 정의이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 단원을 끝까지 읽고, 증명의 단계와 예의 수(길이의 분포, 위수, 번갈은 합)를 다시 셈했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콕세터 계와 부호 준동형 $\varepsilon$은 [[coxeter-system|콕세터 계]], 낱말과 그 곱, 길이 $\operatorname{len}$, 가장 짧은 낱말은 [[length-and-positive-roots|길이와 뒤집히는 양근]], 반사와 그 집합 $T$는 [[reflections-and-strong-exchange|콕세터 계의 반사와 강한 교환]], 부분순서는 [[partial-order|부분순서]]의 것이다. $(W; s_1, \dots, s_n)$은 콕세터 계이다.

**한 칸 오르기.** $y, w \in W$에 대하여 $y^{-1}w \in T$이고 $\operatorname{len}(w) = \operatorname{len}(y) + 1$일 때 $y$에서 $w$로 **한 칸 오른다**고 하고 $y \to w$로 쓴다. 곧 $w = yt$인 반사 $t$가 있고 길이가 정확히 $1$ 늘어나는 것이다.

**브루하트 순서.** $y, w \in W$에 대하여, $0$ 이상인 정수 $r$과
$$
y = y_0 \to y_1 \to \cdots \to y_r = w
$$
인 $W$의 원소의 열 $y_0, \dots, y_r$이 있을 때 $y \sqsubseteq w$로 쓴다. $r = 0$이면 $y = w$이다. 관계 $\sqsubseteq$를 $(W; s_1, \dots, s_n)$의 **브루하트 순서**(Bruhat order)라 하고, 위와 같은 열을 $y$에서 $w$까지 **오르는 길**이라 한다.

다음이 성립한다. $y, w \in W$이고 $1 \le i \le n$이다.

1. (한 칸의 성질)
   - (i) $y^{-1}w \in T$인 것은 정확히 $wy^{-1} \in T$일 때이다.
   - (ii) $y \to w$인 것은 정확히 $y^{-1} \to w^{-1}$일 때이다.
   - (iii) $\operatorname{len}(s_iy) > \operatorname{len}(y)$이면 $y \to s_iy$이고, $\operatorname{len}(s_iy) < \operatorname{len}(y)$이면 $s_iy \to y$이다. $ys_i$에 대해서도 그러하다.
2. (**부분순서**) $\sqsubseteq$는 $W$ 위의 부분순서이다. $y \sqsubseteq w$이면 $\operatorname{len}(y) \le \operatorname{len}(w)$이고, 이때 등호가 성립하는 것은 정확히 $y = w$일 때이다. $y$에서 $w$까지 오르는 길 $y_0, \dots, y_r$에서는 언제나 $r = \operatorname{len}(w) - \operatorname{len}(y)$이다.
3. (역원) $y \sqsubseteq w$인 것은 정확히 $y^{-1} \sqsubseteq w^{-1}$일 때이다.
4. (가장 작은 원소) $i_1 \cdots i_k$가 $w$의 가장 짧은 낱말이고 $w_j = s_{i_1} \cdots s_{i_j}$($0 \le j \le k$)라 하면 $w_0, w_1, \dots, w_k$는 $1$에서 $w$까지 오르는 길이다. 따라서 모든 $w \in W$에서 $1 \sqsubseteq w$이다. $y \sqsubseteq 1$인 것은 정확히 $y = 1$일 때이고, $y \sqsubseteq s_i$인 것은 정확히 $y = 1$이거나 $y = s_i$일 때이다.
:::

:::english
Let $(W;s_1,\dots,s_n)$ be a Coxeter system with set of reflections $T$ and length function $\operatorname{len}$. For $y,w\in W$ write $y\to w$, and say that one **goes up one step** from $y$ to $w$, if $y^{-1}w\in T$ and $\operatorname{len}(w)=\operatorname{len}(y)+1$. Write $y\sqsubseteq w$ if there are an integer $r\ge0$ and elements $y=y_0\to y_1\to\cdots\to y_r=w$ of $W$; for $r=0$ this means $y=w$. The relation $\sqsubseteq$ is called the **Bruhat order** of the Coxeter system, and such a sequence is called an ascending path from $y$ to $w$.

The following hold for $y,w\in W$ and $1\le i\le n$.

1. (i) $y^{-1}w\in T$ if and only if $wy^{-1}\in T$. (ii) $y\to w$ if and only if $y^{-1}\to w^{-1}$. (iii) If $\operatorname{len}(s_iy)>\operatorname{len}(y)$, then $y\to s_iy$; if $\operatorname{len}(s_iy)<\operatorname{len}(y)$, then $s_iy\to y$. The same holds for $ys_i$.
2. (**Partial order**) $\sqsubseteq$ is a partial order on $W$. If $y\sqsubseteq w$, then $\operatorname{len}(y)\le\operatorname{len}(w)$, with equality if and only if $y=w$. Every ascending path $y_0,\dots,y_r$ from $y$ to $w$ has $r=\operatorname{len}(w)-\operatorname{len}(y)$.
3. $y\sqsubseteq w$ if and only if $y^{-1}\sqsubseteq w^{-1}$.
4. If $i_1\cdots i_k$ is a reduced word of $w$ and $w_j=s_{i_1}\cdots s_{i_j}$ for $0\le j\le k$, then $w_0,\dots,w_k$ is an ascending path from $1$ to $w$. Hence $1\sqsubseteq w$ for all $w\in W$. Moreover $y\sqsubseteq1$ if and only if $y=1$, and $y\sqsubseteq s_i$ if and only if $y=1$ or $y=s_i$.
:::

## 직관

길이만으로 원소를 견주면 길이가 같은 원소끼리 순서를 정할 수 없고, 길이가 다르더라도 두 원소가 서로 관계있는지는 알 수 없습니다. 브루하트 순서는 '반사 하나를 곱해 길이가 하나 늘었다'는 직접적인 관계만 인정하고, 그것을 이어 붙인 것을 순서로 삼습니다. 길이는 이 순서에서 층수의 역할을 합니다. 한 칸 오를 때마다 층이 정확히 하나 올라가므로, 두 원소를 잇는 길은 어느 것이나 칸 수가 같습니다.

곱하는 것이 생성원만이 아니라 모든 반사라는 점이 중요합니다. 생성원만 허락하면 낱말의 맨 앞이나 맨 끝에 글자를 붙이는 것만 됩니다. 반사까지 허락하면 낱말의 한가운데에 글자를 끼워 넣는 것도 한 칸이 될 수 있습니다. 예를 들어 $s_1s_3$의 사이에 $s_2$를 끼운 $s_1s_2s_3$은 $s_1s_3$에 반사 $s_3s_2s_3$을 곱한 것입니다.

## 증명

:::idea
길이가 한 칸마다 정확히 $1$씩 커지므로 되돌아올 수 없습니다. 이것이 반대칭성입니다. 나머지는 $T$가 켤레와 역원으로 닫혀 있다는 것에서 나옵니다.
:::

:::hint
$wy^{-1} = y(y^{-1}w)y^{-1}$입니다.
:::

:::hint
$y \sqsubseteq w$이고 $w \sqsubseteq y$이면 두 길을 이어 붙인 길의 칸 수는 얼마일까요?
:::

:::proof
**(1)** (i) $wy^{-1} = y(y^{-1}w)y^{-1}$이고 $y^{-1}w = y^{-1}(wy^{-1})y$이다. 반사의 켤레는 반사이므로(콕세터 계의 반사와 강한 교환의 (1)) 한쪽이 $T$에 속하면 다른 쪽도 속한다.

(ii) $y \to w$라 하자. (i)에 의해 $t = wy^{-1} \in T$이고, $t^2 = 1$이므로(같은 (1)) $(y^{-1})^{-1}w^{-1} = yw^{-1} = t^{-1} = t \in T$이다. 역원을 잡아도 길이가 같으므로(길이와 뒤집히는 양근의 (1)의 (ii)) $\operatorname{len}(w^{-1}) = \operatorname{len}(y^{-1}) + 1$이고, $y^{-1} \to w^{-1}$이다. 이것을 $y^{-1}$과 $w^{-1}$에 쓰면 거꾸로도 성립한다.

(iii) $s_i \in T$이고 $(s_iy)y^{-1} = s_i = y(s_iy)^{-1}$이다. (i)에 의해 $y^{-1}(s_iy) \in T$이고 $(s_iy)^{-1}y \in T$이다. $\operatorname{len}(s_iy)$는 $\operatorname{len}(y) + 1$이거나 $\operatorname{len}(y) - 1$이므로(길이와 뒤집히는 양근의 (1)의 (iii)) 커지면 $y \to s_iy$, 작아지면 $s_iy \to y$이다. $ys_i$에서는 $y^{-1}(ys_i) = s_i = (ys_i)^{-1}y$이고 나머지는 같다.

**(2)** $y$에서 $w$까지 오르는 길 $y_0, \dots, y_r$에서 길이는 한 칸마다 $1$씩 커지므로 $\operatorname{len}(w) = \operatorname{len}(y) + r$이다. 따라서 $r = \operatorname{len}(w) - \operatorname{len}(y) \ge 0$이고, $\operatorname{len}(y) = \operatorname{len}(w)$이면 $r = 0$이므로 $y = w$이다. $y = w$이면 물론 길이가 같다.

$r = 0$인 길이 있으므로 $\sqsubseteq$는 반사적이다. $y \sqsubseteq z$이고 $z \sqsubseteq w$이면 두 길을 $z$에서 이은 것이 $y$에서 $w$까지 오르는 길이므로 $\sqsubseteq$는 추이적이다. $y \sqsubseteq w$이고 $w \sqsubseteq y$이면 $\operatorname{len}(y) \le \operatorname{len}(w) \le \operatorname{len}(y)$이므로 두 길이가 같고, 앞 문단에 의해 $y = w$이다. 따라서 반대칭적이다.

**(3)** (1)의 (ii)에 의해 $y_0, \dots, y_r$이 $y$에서 $w$까지 오르는 길이면 $y_0^{-1}, \dots, y_r^{-1}$은 $y^{-1}$에서 $w^{-1}$까지 오르는 길이다. 이것을 $y^{-1}$과 $w^{-1}$에 쓰면 거꾸로도 성립한다.

**(4)** 가장 짧은 낱말의 앞부분도 가장 짧은 낱말이므로(길이와 뒤집히는 양근의 (1)의 (ii)) $\operatorname{len}(w_j) = j$이다. $1 \le j \le k$이면 $w_j = w_{j-1}s_{i_j}$이고 $w_{j-1}^{-1}w_j = s_{i_j} \in T$이므로 $w_{j-1} \to w_j$이다. $w_0 = 1$이고 $w_k = w$이므로 이것은 $1$에서 $w$까지 오르는 길이고, $1 \sqsubseteq w$이다.

$y \sqsubseteq 1$이면 (2)에 의해 $\operatorname{len}(y) \le 0$이므로 $y = 1$이다. $y \sqsubseteq s_i$이면 $\operatorname{len}(y) \le 1$이고, $\operatorname{len}(y) = 1 = \operatorname{len}(s_i)$이면 (2)에 의해 $y = s_i$, $\operatorname{len}(y) = 0$이면 $y = 1$이다. 거꾸로 $1 \sqsubseteq s_i$이고 $s_i \sqsubseteq s_i$이다.
:::

## 예시와 반례

:::example[생성원이 둘일 때]
$n = 2$이면 길이가 홀수인 원소는 모두 반사입니다. $s_1$과 $s_2$가 번갈아 나오는 길이가 홀수인 낱말은 거꾸로 읽어도 같으므로, 그 곱은 한가운데 글자의 생성원을 켤레로 옮긴 것이기 때문입니다. 그래서 길이가 $1$ 다른 두 원소 $y$, $w$에서는 $\varepsilon(y^{-1}w) = -1$이라 $y^{-1}w$의 길이가 홀수이고, 짧은 것에서 긴 것으로 언제나 한 칸 오릅니다. $\operatorname{len}(y) < \operatorname{len}(w)$이면 $w$의 가장 짧은 낱말의 앞부분 가운데 $y$보다 긴 것들을 차례로 밟아 $w$에 이릅니다. 결국 $y \sqsubseteq w$인 것은 정확히 $y = w$이거나 $\operatorname{len}(y) < \operatorname{len}(w)$일 때입니다.
:::

:::example[생성원만 곱해서는 나오지 않는 한 칸]
[[symmetric-group-as-a-coxeter-group|콕세터 군으로 본 대칭군]]의 $S_4$에서 $s_1s_3 \to s_1s_2s_3$입니다. 길이는 $2$와 $3$이고 $(s_1s_3)^{-1}s_1s_2s_3 = s_3s_2s_3$은 $s_2$의 켤레이므로 반사입니다. 그런데 $s_1s_2s_3$의 왼쪽이나 오른쪽에 생성원 하나를 곱해 길이가 $2$가 되는 것은 $s_2s_3$과 $s_1s_2$뿐입니다. 그러므로 $s_1s_3$에 생성원 하나를 곱해서는 $s_1s_2s_3$을 얻지 못합니다.
:::

:::counterexample[길이만 짧은 원소]
$S_4$에서 $\operatorname{len}(s_3) = 1 < 2 = \operatorname{len}(s_1s_2)$이지만 $s_3 \sqsubseteq s_1s_2$가 아닙니다. (2)에 의해 오르는 길이 있다면 한 칸이어야 합니다. 그런데 $s_3^{-1}s_1s_2 = (3\ 4)(1\ 2)(2\ 3)$은 $1$을 $2$로, $2$를 $4$로, $4$를 $3$으로, $3$을 $1$로 보내는 길이 $4$인 순환치환이고, $S_4$의 반사는 호환뿐입니다(콕세터 군으로 본 대칭군의 (3)).
:::

:::counterexample[양쪽에 같은 원소를 곱하기]
$y \sqsubseteq w$라고 해서 $yz \sqsubseteq wz$인 것은 아닙니다. $y = 1$, $w = z = s_1$이면 $1 \sqsubseteq s_1$이지만 $yz = s_1$이고 $wz = 1$이므로 순서가 거꾸로 됩니다. 이 순서는 군의 곱셈과 그대로는 맞지 않습니다.
:::

## 확인 질문

:::check[$i \ne j$이면 언제나 $m(i, j) = 2$일 때, 브루하트 순서는 어떤 순서인가?]
포함 관계입니다. 생성원들이 서로 가환이므로 $W$는 아벨군이고, 켤레를 잡아도 그대로여서 $T = \{s_1, \dots, s_n\}$입니다. $w$의 가장 짧은 낱말에 나오는 글자의 집합을 $\operatorname{J}(w)$라 하면([[matsumoto-theorem|마쓰모토 정리]]의 (4)), 가장 짧은 낱말에서는 같은 글자가 두 번 나오지 않으므로 $w$는 $\operatorname{J}(w)$로 정해집니다. $y \to w$는 $\operatorname{J}(y)$에 글자 하나를 더한 것이 $\operatorname{J}(w)$라는 뜻입니다. 따라서 $y \sqsubseteq w$인 것은 정확히 $\operatorname{J}(y) \subseteq \operatorname{J}(w)$일 때입니다.
:::

:::check[$y \sqsubseteq w$이고 $\operatorname{len}(w) = \operatorname{len}(y) + 3$일 때, $y$와 $w$ 사이에 길이가 $\operatorname{len}(y) + 1$인 원소가 반드시 있는가?]
있습니다. $y$에서 $w$까지 오르는 길은 (2)에 의해 $y \to y_1 \to y_2 \to w$ 꼴이고, $y_1$의 길이가 $\operatorname{len}(y) + 1$이며 $y \sqsubseteq y_1 \sqsubseteq w$입니다.
:::
