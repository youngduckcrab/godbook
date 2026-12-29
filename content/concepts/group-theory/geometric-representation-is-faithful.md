---
title: 기하 표현은 충실하다
title_en: The Geometric Representation Is Faithful
aliases: [기하 표현의 충실성, 콕세터 군의 길이와 근의 부호, 티츠의 정리, 쌍대공간의 방, faithfulness of the geometric representation, Tits theorem, fundamental chamber in the dual space]
kind: theorem
field: group-theory
msc: ["20F55"]
level: undergrad
summary: "콕세터 군의 원소가 단순근을 보낸 벡터의 계수는 모두 0 이상이거나 모두 0 이하이고, 어느 쪽인지는 생성원을 하나 곱할 때 낱말의 길이가 느는지 주는지와 같다. 이것에서 기하 표현이 단사라는 것과, 쌍대공간의 방을 군의 원소로 옮긴 조각들이 서로 겹치지 않는다는 것을 얻는다."
requires: [set, set-operations, function, injective-surjective-bijective, even-and-odd, real-number-arithmetic, order-properties-of-reals, group, group-homomorphism, homomorphism-kernel-and-image, subgroup-generated-by-a-subset, group-action, linear-maps-over-a-field, basis-over-a-field, finite-sums-in-a-ring, dual-space, general-linear-group-of-a-vector-space, word-length-and-half-planes, coxeter-matrix-and-coxeter-group, coxeter-system, geometric-form-of-a-coxeter-matrix, two-generators-in-the-geometric-representation]
proof: full
sources:
  - ref: singla-finite-coxeter-groups
    loc: "1.3 Relation between finite reflection groups and finite Coxeter groups, Theorem 1.20, p.6"
    checked: original
    note: "출처는 충실한 준동형이 하나 있다고 증명 없이 적는다. 이 항목의 증명은 쌍곡 반사군에 쓴 '낱말의 길이와 반쪽들' 의 가정을 쌍대공간의 반쪽에서 확인한다. 출처의 이 절은 유한 콕세터 군을 다루며 형식이 비퇴화라고 적는다. 이 항목은 군이 무한한 경우도 다루고, 성분이 무한인 크기 2 의 행렬에서는 형식이 퇴화하므로 증명에 비퇴화를 쓰지 않는다."
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "2.1 Coxeter Systems, p.15"
    checked: original
    note: "출처는 군이 유한하지 않아도 기하 표현이 충실하다고 적고 증명은 다른 책으로 미룬다."
  - ref: lusztig-hecke-algebras-unequal-parameters
    loc: "1 Coxeter groups, Corollary 1.4, p.11–12"
    checked: original
    note: "두 생성원만 쓴 원소의 길이를 군 전체의 생성원에 관한 길이로 적는다. (4)가 이것이고, 출처는 증명을 따로 적지 않는다."
  - ref: geck-malle-reflection-groups
    loc: "2.4. Theorem, p.12"
    checked: original
    note: "카르탕 행렬로 정한 반사들이 생성하는 군이 콕세터 계를 이룬다는 정리이고, (1)의 충실성에 해당한다. 증명은 다른 책을 가리킨다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 기하 표현과 충실성의 증명을 줄마다 다시 따지고 작은 군에서 부호와 길이를 셈해 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콕세터 계 $(W; s_1, \dots, s_n)$은 [[coxeter-system|콕세터 계]], 공간 $V$, 단순근 $\alpha_1, \dots, \alpha_n$, 기하 표현 $\sigma : W \to GL(V)$는 [[geometric-form-of-a-coxeter-matrix|콕세터 행렬의 쌍선형 형식과 기하 표현]], 번갈은 곱 $\operatorname{alt}_q(g, h)$는 [[coxeter-matrix-and-coxeter-group|콕세터 행렬과 콕세터 군]]의 것이다. 쌍대공간 $V^\vee$는 [[dual-space|쌍대공간과 쌍대기저]], 군의 작용은 [[group-action|군의 작용]], 낱말의 길이 $\operatorname{wl}$과 $W_{i,j}$, $\operatorname{wl}_{i,j}$는 [[word-length-and-half-planes|낱말의 길이와 반쪽들]]의 것이다. $v \in V$를 $v = \sum_{k=1}^{n} c_k\alpha_k$로 쓸 때의 실수 $c_1, \dots, c_n$을 $v$의 **계수**라 한다.

$n$은 $0$ 이상인 정수이고 $(W; s_1, \dots, s_n)$은 크기가 $n$인 콕세터 행렬 $M$의 콕세터 계이다. $\operatorname{wl}$은 $s_1, \dots, s_n$에 관한 낱말의 길이이고, $n = 0$이면 하나뿐인 원소에 대해 $\operatorname{wl}(1) = 0$으로 둔다. 다음이 성립한다.

1. (**충실성**) $\sigma : W \to GL(V)$는 단사이다. 또 모든 $i$에서 $\sigma(w)\alpha_i = \alpha_i$인 $w \in W$는 $1$뿐이다.
2. (**길이와 부호**) 모든 $w \in W$와 $1 \le i \le n$인 모든 $i$에서 다음 둘 가운데 정확히 하나가 성립한다.
   - (i) $\sigma(w)\alpha_i$의 계수는 모두 $0$ 이상이고 $\operatorname{wl}(ws_i) = \operatorname{wl}(w) + 1$이다.
   - (ii) $\sigma(w)\alpha_i$의 계수는 모두 $0$ 이하이고 $\operatorname{wl}(ws_i) = \operatorname{wl}(w) - 1$이다.
3. (쌍대공간의 방) $w \in W$와 $f \in V^\vee$에 대하여, $v \in V$에서의 값이 $f(\sigma(w^{-1})v)$인 범함수를 $w \cdot f$라 하면 이것은 $W$의 $V^\vee$ 위의 작용이다.
   $$
   \begin{aligned}
   C = \{f \in V^\vee :{} &\text{모든 } i \text{에서} \\
   &f(\alpha_i) > 0\}
   \end{aligned}
   $$
   은 공집합이 아니고, $w \ne w'$이면 $(w \cdot C) \cap (w' \cdot C) = \emptyset$이다.
4. (두 생성원의 길이) $i \ne j$이고 $u \in W_{i,j}$이면 $\operatorname{wl}(u) = \operatorname{wl}_{i,j}(u)$이다. 따라서 $q$가 $0$ 이상인 정수이고, $m(i, j)$가 유한한 경우에는 $q \le m(i, j)$이면, $\operatorname{wl}(\operatorname{alt}_q(s_i, s_j)) = q$이다.
:::

:::english
Coxeter systems $(W; s_1, \dots, s_n)$, the space $V$, the simple roots $\alpha_1, \dots, \alpha_n$, the geometric representation $\sigma : W \to GL(V)$ and the alternating products $\operatorname{alt}_q(g, h)$ are as in their entries. The dual space $V^\vee$, group actions, the word length $\operatorname{wl}$, and $W_{i,j}$, $\operatorname{wl}_{i,j}$ are as in theirs. If $v \in V$ is written $v = \sum_{k=1}^{n} c_k\alpha_k$, the real numbers $c_1, \dots, c_n$ are called the **coefficients** of $v$.

Let $n$ be an integer with $n \ge 0$ and $(W; s_1, \dots, s_n)$ a Coxeter system of a Coxeter matrix $M$ of size $n$. $\operatorname{wl}$ is the word length with respect to $s_1, \dots, s_n$; if $n = 0$ we put $\operatorname{wl}(1) = 0$ for the only element. The following hold.

(1) (**Faithfulness**) $\sigma : W \to GL(V)$ is injective. Moreover the only $w \in W$ with $\sigma(w)\alpha_i = \alpha_i$ for all $i$ is $1$.

(2) (**Length and sign**) For every $w \in W$ and every $i$ with $1 \le i \le n$ exactly one of the following holds. (i) All coefficients of $\sigma(w)\alpha_i$ are $\ge 0$ and $\operatorname{wl}(ws_i) = \operatorname{wl}(w) + 1$. (ii) All coefficients of $\sigma(w)\alpha_i$ are $\le 0$ and $\operatorname{wl}(ws_i) = \operatorname{wl}(w) - 1$.

(3) (Chambers in the dual space) For $w \in W$ and $f \in V^\vee$ let $w \cdot f$ be the functional with value $f(\sigma(w^{-1})v)$ at $v \in V$. This is an action of $W$ on $V^\vee$. The set $C$ of all $f \in V^\vee$ with $f(\alpha_i) > 0$ for all $i$ is nonempty, and $(w \cdot C) \cap (w' \cdot C) = \emptyset$ if $w \ne w'$.

(4) (Length in two generators) If $i \ne j$ and $u \in W_{i,j}$, then $\operatorname{wl}(u) = \operatorname{wl}_{i,j}(u)$. Hence $\operatorname{wl}(\operatorname{alt}_q(s_i, s_j)) = q$ for every integer $q \ge 0$ which, in case $m(i, j)$ is finite, satisfies $q \le m(i, j)$.
:::

## 직관

만화경 속을 떠올려 봅시다. 거울들로 둘러싸인 방 하나가 있고, 거울에 비친 방들이 그 둘레를 채웁니다. 군의 원소마다 방이 하나씩 있고 서로 다른 원소의 방은 겹치지 않는다면, 방의 자리만 보고 원소를 알아낼 수 있습니다. 충실하다는 것은 이렇게 움직임이 원소를 빠짐없이 가려낸다는 뜻입니다.

방을 $V$가 아니라 쌍대공간 $V^\vee$에 두는 까닭이 있습니다. $B$가 내적이면 $V$ 안에서 모든 $B(\alpha_i, v)$가 양수인 $v$를 모아 방을 만들어도 됩니다. 그러나 $B$는 퇴화할 수 있고, 그러면 $V$에서 만든 방이 비어 버리기도 합니다. 범함수의 값 $f(\alpha_i)$는 $B$와 상관없이 마음대로 정할 수 있으므로, $V^\vee$의 방은 언제나 비어 있지 않습니다.

방 $w \cdot C$가 거울 $i$의 어느 쪽에 놓이는지가 부호입니다. $C$와 다른 쪽에 있으면 거울 $i$에 비추어 $C$ 쪽으로 되돌릴 수 있으므로 $s_iw$는 $w$보다 짧고, 같은 쪽에 있으면 $s_iw$가 더 깁니다. (2)는 이것을 $w$ 대신 $w^{-1}$에 대해 읽어 단순근의 계수로 적은 것입니다.

## 증명

:::idea
$V^\vee$에서 $f(\alpha_i) > 0$인 반쪽 $A_i$를 잡으면 "낱말의 길이와 반쪽들"의 네 가정이 모두 성립합니다. 처음 셋은 바로 보이고, 두 생성원에 관한 마지막 가정이 번갈은 곱의 계수 계산입니다. 그 항목의 결론을 $w^{-1}$에 써서 근의 말로 옮깁니다.
:::

:::hint
$s_i \cdot A_i$는 어떤 $f$의 집합인가요? $f$가 $\alpha_i$에서 갖는 값으로 적어 보세요.
:::

:::hint
$u \in W_{i,j}$이고 $f(\alpha_i) > 0$, $f(\alpha_j) > 0$이면 $(u \cdot f)(\alpha_i) = f(\sigma(u^{-1})\alpha_i)$입니다. $u^{-1}$의 가장 짧은 낱말이 어느 글자로 끝나는지에 따라 부호가 정해집니다.
:::

:::hint
모든 $f \in C$에서 $f(v) > 0$이면 $v$의 계수는 모두 $0$ 이상입니다. 음수인 계수 $c_k$가 있을 때 $f(\alpha_k)$만 크게 잡아 보세요.
:::

:::proof
$n = 0$이면 $W = \{1\}$이고 $V = \{0\}$, $V^\vee = C = \{o\}$이다. (1)과 (3)은 원소가 하나뿐이어서 성립하고, (2)와 (4)에는 확인할 $i$가 없다. 이제 $n \ge 1$이라 하자.

**작용.** $w \cdot f$는 선형사상의 합성이므로 $V^\vee$의 원소이다. $1 \cdot f = f$이고
$$
\begin{aligned}
&(w \cdot (w' \cdot f))(v) \\
&\quad = (w' \cdot f)(\sigma(w^{-1})v) \\
&\quad = f(\sigma(w'^{-1})\sigma(w^{-1})v) \\
&\quad = f(\sigma((ww')^{-1})v)
\end{aligned}
$$
이므로 $w \cdot (w' \cdot f) = (ww') \cdot f$이다. 곧 작용이다.

"길이 항목"은 [[word-length-and-half-planes|낱말의 길이와 반쪽들]], "번갈은 곱 항목"은 [[two-generators-in-the-geometric-representation|두 생성원이 생성하는 부분군과 기하 표현]]을 뜻한다. 길이 항목을 $k = n$, 군 $W$, 열 $s_1, \dots, s_n$, 집합 $X = V^\vee$와 이 작용, 부분집합 $A_i = \{f \in V^\vee : f(\alpha_i) > 0\}$에 쓴다. 그러면 그 항목의 $C$는 여기의 $C$이고 $B_{i,j} = A_i \cap A_j$이다. 가정을 확인한다.

**가정 (가).** $s_i^2 = 1$이고 $\{s_1, \dots, s_n\}$은 $W$를 생성한다(콕세터 계의 (1)의 (다)).

**가정 (나).** $(s_i \cdot f)(\alpha_i) = f(\sigma_i(\alpha_i)) = -f(\alpha_i)$이므로 $f \in A_i$이면 $s_i \cdot f \notin A_i$이다. 또 $s_i \cdot (s_i \cdot f) = f$이므로 $s_i \cdot A_i = \{f \in V^\vee : f(\alpha_i) < 0\}$이다.

**가정 (다).** 쌍대기저의 합 $f = \alpha_1^\vee + \cdots + \alpha_n^\vee$는 모든 $i$에서 $f(\alpha_i) = 1$이므로([[dual-space|쌍대공간과 쌍대기저]]의 (2)의 (i)) $C$의 원소이다.

**가정 (라).** $i \ne j$, $u \in W_{i,j}$라 하고 $m = m(i, j)$, $q = \operatorname{wl}_{i,j}(u)$라 하자. $f \in B_{i,j}$이면 $(u \cdot f)(\alpha_i) = f(\sigma(u^{-1})\alpha_i)$이다. 가장 짧은 낱말에서 이웃한 두 글자가 같으면 둘을 빼어 더 줄일 수 있으므로, $W_{i,j}$의 원소의 $s_i$, $s_j$에 관한 가장 짧은 낱말에서는 두 글자가 번갈아 나온다. 번갈은 곱 항목의 (3)의 (i)과 (iv)에 의해 $m$이 유한하면 $q \le m$이다. 부호 준동형의 값은 $\varepsilon(u) = (-1)^q$이고 $\varepsilon(s_iu) = -\varepsilon(u)$이므로 $\operatorname{wl}_{i,j}(s_iu) \ne q$이다. 군 $W_{i,j}$와 $s_i$, $s_j$에 길이 항목의 (1)의 (ii)를 쓰면 $\operatorname{wl}_{i,j}(s_iu)$는 $q - 1$이거나 $q + 1$이다.

*$\operatorname{wl}_{i,j}(s_iu) = q - 1$인 경우.* $u' = s_iu$의 가장 짧은 낱말을 잡자. 길이는 $q - 1$이다. 이 낱말이 $s_i$로 시작하면 $u = s_iu'$이 $q - 2$개의 곱이 되어 모순이므로, 낱말은 비었거나 $s_j$로 시작한다. 순서를 뒤집으면 $u'^{-1}$은 두 글자가 번갈아 나오고 비었거나 $s_j$로 끝나는 $q - 1$개의 곱이다. 곧 번갈은 곱 항목의 (2)의 $u_{q-1}$이다. $m$이 유한하면 $q - 1 \le m - 1$이므로, $\sigma(u'^{-1})\alpha_i = x\alpha_i + y\alpha_j$이고 $x, y \ge 0$이며 적어도 하나는 양수이다. $u^{-1} = u'^{-1}s_i$이므로 $\sigma(u^{-1})\alpha_i = -\sigma(u'^{-1})\alpha_i$이고
$$
\begin{aligned}
(u \cdot f)(\alpha_i) &= -xf(\alpha_i) - yf(\alpha_j) \\
&< 0
\end{aligned}
$$
이다. 따라서 $u \cdot B_{i,j} \subseteq s_i \cdot A_i$이고, (라)의 둘째 경우가 성립한다.

*$\operatorname{wl}_{i,j}(s_iu) = q + 1$인 경우.* $u$의 가장 짧은 낱말은 $s_i$로 시작할 수 없다. 시작한다면 $s_iu$가 $q - 1$개의 곱이 되기 때문이다. $m$이 유한하면 $q \ne m$이다. $q = m$이면 $u$는 길이 $m$인 번갈은 곱이고 번갈은 곱 항목의 (3)의 (ii)에 의해 $\operatorname{alt}_m(s_i, s_j)$와 같아서, $s_i$로 시작하는 가장 짧은 낱말을 갖기 때문이다. 그래서 $q \le m - 1$이다. $u^{-1}$은 두 글자가 번갈아 나오고 비었거나 $s_j$로 끝나는 $q$개의 곱, 곧 $u_q$이므로, 번갈은 곱 항목의 (2)에 의해 $\sigma(u^{-1})\alpha_i = x\alpha_i + y\alpha_j$이고 $x, y \ge 0$이며 적어도 하나는 양수이다. 따라서 $(u \cdot f)(\alpha_i) = xf(\alpha_i) + yf(\alpha_j) > 0$이고 $u \cdot B_{i,j} \subseteq A_i$이다.

네 가정이 모두 성립하므로 길이 항목의 결론을 쓸 수 있다.

**(3)** 작용이라는 것과 $C \ne \emptyset$은 보였고, 나머지는 길이 항목의 (3)이다.

**(4)** 첫 문장은 길이 항목의 (5)의 (ii)이고, 둘째 문장은 여기에 번갈은 곱 항목의 (3)의 (iv)를 쓴 것이다.

**(1)** $w \in W$가 모든 $i$에서 $\sigma(w)\alpha_i = \alpha_i$를 만족하면 $\alpha_1, \dots, \alpha_n$이 기저이므로 $\sigma(w) = i_V$이고 $\sigma(w^{-1}) = i_V$이다. 그러면 모든 $f \in V^\vee$에서 $w \cdot f = f$이므로 길이 항목의 (3)에 의해 $w = 1$이다. 따라서 $\operatorname{Ker} \sigma = \{1\}$이고 $\sigma$는 단사이다.

**(2)** 길이 항목의 (2)를 $w^{-1}$과 $i$에 쓴다. 같은 항목의 (1)의 (i)에 의해 $\operatorname{wl}(s_iw^{-1}) = \operatorname{wl}((ws_i)^{-1}) = \operatorname{wl}(ws_i)$이고 $\operatorname{wl}(w^{-1}) = \operatorname{wl}(w)$이다. $f \in C$이면 $(w^{-1} \cdot f)(\alpha_i) = f(\sigma(w)\alpha_i)$이다. $\sigma(w)\alpha_i$의 계수를 $c_1, \dots, c_n$이라 하자.

그 항목의 (가′)이 성립하면 $\operatorname{wl}(ws_i) = \operatorname{wl}(w) + 1$이고 모든 $f \in C$에서 $f(\sigma(w)\alpha_i) > 0$이다. $c_k < 0$인 $k$가 있다고 하자. 양의 실수 $t$마다 $f(\alpha_k) = t$이고 $l \ne k$인 모든 $l$에서 $f(\alpha_l) = 1$인 $f \in C$가 있고(쌍대공간과 쌍대기저의 (1)), 이때 $f(\sigma(w)\alpha_i) = tc_k + d$이다. 여기서 $d$는 $l \ne k$인 $c_l$의 합이고 $t$와 상관없다. $t = 1 + |d|/|c_k|$로 잡으면 $tc_k + d = c_k - |d| + d < 0$이 되어 모순이다. 따라서 계수는 모두 $0$ 이상이고 (i)이 성립한다.

(나′)이 성립하면 $\operatorname{wl}(ws_i) = \operatorname{wl}(w) - 1$이고 $w^{-1} \cdot C \subseteq s_i \cdot A_i$이므로 모든 $f \in C$에서 $f(\sigma(w)\alpha_i) < 0$이다. 곧 $f(-\sigma(w)\alpha_i) > 0$이고, 같은 논법으로 $-c_1, \dots, -c_n$은 모두 $0$ 이상이다. 따라서 (ii)가 성립한다. (i)과 (ii)는 길이의 값이 다르므로 함께 성립하지 않는다.
:::

## 예시와 반례

:::example[길이가 3 인 원소의 부호]
$n = 3$, $m(1, 2) = m(2, 3) = 3$, $m(1, 3) = 2$이고 $w = s_1 s_2 s_3$이라 합시다. 차례로 계산하면
$$
\begin{aligned}
\sigma(w)\alpha_1 &= \sigma_1\sigma_2(\alpha_1) = \alpha_2, \\
\sigma(w)\alpha_2 &= \sigma_1\sigma_2(\alpha_2 + \alpha_3) = \alpha_3, \\
\sigma(w)\alpha_3 &= -\sigma_1(\alpha_2 + \alpha_3) \\
&= -(\alpha_1 + \alpha_2 + \alpha_3)
\end{aligned}
$$
입니다. (2)에 의해 $ws_1$과 $ws_2$는 $w$보다 길고 $ws_3 = s_1 s_2$는 $w$보다 짧습니다. 낱말을 하나하나 견주지 않고 벡터 세 개의 부호만 보고 알아냈습니다.
:::

:::example[무한 이면체군의 방]
$n = 2$, $m(1, 2) = \infty$이면 $f \in V^\vee$를 두 값 $(f(\alpha_1), f(\alpha_2)) = (x, y)$로 적을 수 있습니다. $s_1$은 $(x, y)$를 $(-x, y + 2x)$로, $s_2$는 $(x + 2y, -y)$로 보냅니다. 두 경우 모두 $x + y$는 그대로입니다. $C$에서 $x + y = 1$인 부분은 $0 < x < 1$인 열린구간이고, $s_1$로 옮기면 $-1 < x < 0$, $s_2$로 옮기면 $1 < x < 2$가 됩니다. 계속 옮긴 조각들은 모두 길이가 $1$인 열린구간이고 서로 겹치지 않습니다. 한편 $V$에서는 $B(\alpha_2, v) = -B(\alpha_1, v)$이므로 $B(\alpha_1, v) > 0$이고 $B(\alpha_2, v) > 0$인 $v$가 하나도 없습니다.
:::

:::counterexample[다른 기저에서는 부호가 섞인다]
계수의 부호가 섞이지 않는다는 것은 단순근을 기저로 쓸 때의 이야기입니다. $n = 2$, $m(1, 2) = 3$에서 $\alpha_1$과 $\beta = \alpha_1 + \alpha_2 = \sigma_1(\alpha_2)$도 $V$의 기저입니다. 그런데 $\alpha_2 = \beta - \alpha_1$은 이 기저에서 부호가 섞입니다.
:::

## 확인 질문

:::check[$\sigma(w)\alpha_i$의 계수가 모든 $i$에서 $0$ 이상이면 $w$는 무엇인가?]
$w = 1$입니다. (2)에 의해 모든 $i$에서 $\operatorname{wl}(ws_i) = \operatorname{wl}(w) + 1$입니다. $w \ne 1$이면 가장 짧은 낱말의 마지막 글자 $s_i$에 대해 $ws_i$가 더 짧아야 하므로 어긋납니다.
:::

:::check[$m(i, j) = \infty$일 때 $\operatorname{wl}\bigl((s_i s_j)^{10}\bigr)$은? 다른 생성원 $s_k$를 써서 더 짧게 쓸 수는 없는가?]
$20$이고, 더 짧게 쓸 수 없습니다. $(s_i s_j)^{10} = \operatorname{alt}_{20}(s_i, s_j)$이고 (4)에 의해 군 전체에서 잰 길이도 $20$입니다. (4)는 두 생성원이 만드는 원소에는 다른 생성원이 지름길을 주지 않는다는 뜻입니다.
:::
