---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[둘까지만 세는 모노이드]
$M = \{0, 1, 2\}$에서 $i \ast j$를 $i + j \le 2$이면 $i + j$, $i + j > 2$이면 $2$로 정하자. $\Sigma = \{a, b\}$라 하자.

1. $(M, \ast)$가 모노이드임을 보이고 곱셈표를 적어라.
2. $h(a) = 1$, $h(b) = 0$인 준동형 $h : \Sigma^* \to M$의 값 $h(w)$는 $w$의 무엇을 나타내는가?
3. $h$가 알아보는 언어를 모두 적어라.
:::

:::solution
**1.** 음이 아닌 정수 $n$에 대하여 $n$과 $2$ 가운데 크지 않은 것을 $\tau(n)$으로 쓰자. $i \ast j = \tau(i + j)$이다. 음이 아닌 정수 $m$, $n$에서
$$
\tau(\tau(m) + n) = \tau(m + n)
$$
이다. $m \le 2$이면 $\tau(m) = m$이고, $m > 2$이면 두 쪽이 모두 $2$이기 때문이다. 덧셈의 순서를 바꾸면 $\tau(m + \tau(n)) = \tau(m + n)$이다. 따라서 $(i \ast j) \ast k = \tau(\tau(i + j) + k) = \tau(i + j + k)$이고 $i \ast (j \ast k)$도 같은 값이다. $0 \ast i = i \ast 0 = \tau(i) = i$이므로 $0$이 항등원이다. 곱셈표는 다음과 같다.

| $\ast$ | $0$ | $1$ | $2$ |
|---|---|---|---|
| $0$ | $0$ | $1$ | $2$ |
| $1$ | $1$ | $2$ | $2$ |
| $2$ | $2$ | $2$ | $2$ |

**2.** $h(w) = \tau(|w|_a)$이다. $w = \varepsilon$이면 두 쪽이 $0$이다. $w$에서 맞으면
$$
\begin{aligned}
h(wa) &= \tau(\tau(|w|_a) + 1) \\
&= \tau(|w|_a + 1), \\
h(wb) &= \tau(\tau(|w|_a) + 0) \\
&= \tau(|w|_a)
\end{aligned}
$$
이므로 $wa$와 $wb$에서도 맞다. 곧 $h(w)$는 $a$가 나오지 않으면 $0$, 정확히 한 번 나오면 $1$, 두 번 이상 나오면 $2$이다.

**3.** [[recognition-by-a-finite-monoid|유한 모노이드로 언어 알아보기]]의 정의에 의해 $h$가 알아보는 언어는 $P \subseteq M$에 대한 $h^{-1}(P)$이다. $a$가 나오지 않는 단어, 한 번 나오는 단어, 두 번 이상 나오는 단어 전체의 언어를 차례로 $L_0$, $L_1$, $L_2$라 하면 $h^{-1}(P)$는 $i \in P$인 $L_i$들의 합집합이다. $\varepsilon \in L_0$, $a \in L_1$, $aa \in L_2$이고 세 언어는 둘씩 만나지 않으므로, $P$가 다르면 언어도 다르다. 모두 $2^3 = 8$개이다.
$$
\begin{gathered}
\emptyset,\quad L_0,\quad L_1,\quad L_2, \\
L_0 \cup L_1,\quad L_0 \cup L_2, \\
L_1 \cup L_2,\quad \Sigma^*
\end{gathered}
$$
예를 들어 $L_1 \cup L_2$는 $a$가 나오는 단어 전체이고, $L_0 \cup L_2$는 $a$가 정확히 한 번 나오는 단어 전체의 여집합이다.
:::

:::exercise[전이 모노이드의 원소 찾기]
$\Sigma = \{a, b\}$이고, 상태가 $0, 1, 2$, 처음 상태와 하나뿐인 끝 상태가 $0$인 오토마톤 $\mathcal{A}$의 전이표가 다음과 같다.

| 상태 | $a$ | $b$ |
|---|---|---|
| $0$ | $1$ | $0$ |
| $1$ | $2$ | $0$ |
| $2$ | $0$ | $0$ |

1. $\mathcal{A}$가 단어 $w$를 받아들이는 것은 정확히, $w$의 끝에 이어진 $a$의 개수가 $3$의 배수일 때임을 보여라. 여기서 끝에 이어진 $a$의 개수는 $a^k$가 $w$의 끝부분인 가장 큰 $k \ge 0$이다.
2. 전이 모노이드 $T(\mathcal{A})$의 원소를 모두 구하고, 각각을 주는 가장 짧은 단어를 하나씩 적어라.
3. $\operatorname{Syn}(L(\mathcal{A}))$의 원소는 몇 개인가?
:::

:::solution
**1.** $w$의 끝에 이어진 $a$의 개수를 $3$으로 나눈 나머지를 $s(w)$라 하자. $s(\varepsilon) = 0$이다. $a$를 더 읽으면 그 개수가 $1$ 커지고, $b$를 더 읽으면 $0$이 된다. 표의 두 열이 바로 이것이므로 [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 (5)에 의해 $w$를 읽은 뒤의 상태는 $s(w)$이고, 받아들이는 것은 정확히 $s(w) = 0$일 때이다.

**2.** 함수 $\delta_w$를 상태 $0, 1, 2$에서의 값의 차례로 적는다. $\varepsilon$에서 시작해 글자를 하나씩 뒤에 붙이고, 새 함수가 나오지 않을 때까지 되풀이한다. [[transition-monoid|전이 모노이드]]의 (1)에 의해 $\delta_{wc}$의 값은 $\delta_w$의 값마다 글자 $c$로 한 걸음 더 간 것이다.

| 단어 | 값 | $a$를 붙이면 | $b$를 붙이면 |
|---|---|---|---|
| $\varepsilon$ | $0, 1, 2$ | $1, 2, 0$ | $0, 0, 0$ |
| $a$ | $1, 2, 0$ | $2, 0, 1$ | $0, 0, 0$ |
| $b$ | $0, 0, 0$ | $1, 1, 1$ | $0, 0, 0$ |
| $aa$ | $2, 0, 1$ | $0, 1, 2$ | $0, 0, 0$ |
| $ba$ | $1, 1, 1$ | $2, 2, 2$ | $0, 0, 0$ |
| $baa$ | $2, 2, 2$ | $0, 0, 0$ | $0, 0, 0$ |

뒤의 두 열에 나오는 함수가 모두 둘째 열에 있으므로, 단어의 길이에 대한 귀납법에 의해 $T(\mathcal{A})$의 원소는 이 여섯이다. 길이가 짧은 단어부터 붙여 나갔으므로 첫째 열의 단어는 그 함수를 주는 가장 짧은 단어이다. $\delta_{ab}$는 $0, 0, 0$이고 $\delta_{ba}$는 $1, 1, 1$이므로 이 모노이드는 교환법칙을 만족하지 않는다.

**3.** $0, 1, 2$는 차례로 $\varepsilon, a, aa$로 도달된다. $aa$를 읽으면 $1$에서는 $0$에, $0$에서는 $2$에, $2$에서는 $1$에 닿으므로 $aa$는 $1$을 $0$, $2$와 구별하고, $\varepsilon$은 $0$과 $2$를 구별한다. [[minimal-automaton|최소 오토마톤]]의 (3)에 의해 $\mathcal{A}$는 최소 오토마톤이고 $L = L(\mathcal{A})$의 왼쪽 몫 오토마톤 $\mathcal{A}_L$과 동형이다. 동형사상은 상태의 이름만 바꾸므로, 두 단어가 $\mathcal{A}$에서 같은 함수를 주는 것은 정확히 $\mathcal{A}_L$에서 같은 함수를 주는 것이고, 두 전이 모노이드의 원소의 개수가 같다. [[syntactic-monoid-is-the-smallest|구문 모노이드의 최소성]]의 (3)에 의해 $\operatorname{Syn}(L)$의 원소는 $6$개이다.
:::

:::exercise[교집합을 알아보는 모노이드]
$M_1$과 $M_2$가 모노이드이면 $M_1 \times M_2$는 $(m, n)(m', n') = (mm', nn')$으로 모노이드이고 항등원은 $(e_{M_1}, e_{M_2})$이다. 성분마다 결합법칙과 항등원의 조건이 성립하기 때문이다. $L_1, L_2 \subseteq \Sigma^*$라 하자.

1. $h_1 : \Sigma^* \to M_1$이 $L_1$을, $h_2 : \Sigma^* \to M_2$가 $L_2$를 알아보면, $h(w) = (h_1(w), h_2(w))$인 $h : \Sigma^* \to M_1 \times M_2$는 $L_1 \cap L_2$와 $L_1 \cup L_2$를 알아보는 모노이드 준동형임을 보여라.
2. $L_1$, $L_2$가 정규언어이면 $|\operatorname{Syn}(L_1 \cap L_2)| \le |\operatorname{Syn}(L_1)| \cdot |\operatorname{Syn}(L_2)|$임을 보여라.
3. $\Sigma = \{a, b\}$에서 $a$가 짝수 번 나오는 단어 전체를 $L_1$, $b$가 짝수 번 나오는 단어 전체를 $L_2$, $a$가 홀수 번 나오는 단어 전체를 $L_3$이라 하자. 2의 부등식이 $L_1$과 $L_2$에서는 등식이고 $L_1$과 $L_3$에서는 등식이 아님을 보여라.
:::

:::solution
**1.** $h(uv) = (h_1(u)h_1(v), h_2(u)h_2(v)) = h(u)h(v)$이고 $h(\varepsilon) = (e_{M_1}, e_{M_2})$이므로 $h$는 준동형이다. $L_1 = h_1^{-1}(P_1)$, $L_2 = h_2^{-1}(P_2)$라 하자. $w \in L_1 \cap L_2$인 것은 정확히 $h(w) \in P_1 \times P_2$일 때이고, $w \in L_1 \cup L_2$인 것은 정확히 $h(w)$가
$$
\begin{aligned}
\{(m, n) \in M_1 \times M_2 : {}&m \in P_1\text{이거나} \\
&n \in P_2\}
\end{aligned}
$$
의 원소일 때이다. 두 언어 모두 $M_1 \times M_2$의 어떤 부분집합의 역상이다.

**2.** [[syntactic-monoid|구문 모노이드]]의 (2)에 의해 구문 준동형 $h_{L_1}$과 $h_{L_2}$는 각각 $L_1$과 $L_2$를 알아본다. 1에 의해 $\operatorname{Syn}(L_1) \times \operatorname{Syn}(L_2)$는 $L_1 \cap L_2$를 알아본다. [[syntactic-monoid-is-the-smallest|구문 모노이드의 최소성]]의 (2)에 의해 $\operatorname{Syn}(L_1)$과 $\operatorname{Syn}(L_2)$는 유한집합이므로 이 모노이드는 원소가 $|\operatorname{Syn}(L_1)| \cdot |\operatorname{Syn}(L_2)|$개인 유한 모노이드이고([[sum-over-a-finite-set|유한집합 위의 합]]의 (7)), 같은 항목의 (2)에 의해 부등식이 성립한다.

**3.** $M = \{1, -1\}$은 정수의 곱셈으로 모노이드이고, $a$를 $-1$로, $b$를 $1$로 보내는 준동형의 $w$에서의 값은 $(-1)^{|w|_a}$이므로 $M$은 $L_1$과 $L_3$을 알아본다. $a$와 $b$의 역할을 바꾸면 $M$은 $L_2$도 알아본다. 구문 모노이드의 최소성의 (2)에 의해 세 구문 모노이드의 원소는 $2$개 이하이다. 원소가 하나인 모노이드는 모든 단어에 같은 값을 주므로 [[recognition-by-a-finite-monoid|유한 모노이드로 언어 알아보기]]의 (1)에 의해 $\emptyset$과 $\Sigma^*$만 알아본다. $L_1$, $L_2$, $L_3$은 그 둘이 아니므로 원소는 정확히 $2$개씩이다.

*$L_1$과 $L_2$.* $L = L_1 \cap L_2$는 $a$와 $b$가 모두 짝수 번 나오는 단어 전체이다. $\varepsilon, a, b, ab$에서 $a$와 $b$의 개수의 짝홀을 함께 적으면 네 단어가 모두 다르다. 이 가운데 서로 다른 $u$, $v$를 잡으면 $uu$에서는 두 개수가 모두 짝수이고 $vu$에서는 적어도 하나가 홀수이므로 $uu \in L$, $vu \notin L$이다. 곧 네 단어는 $L$에 관하여 둘씩 구별되고 왼쪽 몫이 $4$개 이상이다. 구문 모노이드의 최소성의 (4)에 의해 $|\operatorname{Syn}(L)| \ge 4$이고, 2에 의해 $4$ 이하이므로 등식이다.

*$L_1$과 $L_3$.* $L_1 \cap L_3 = \emptyset$이고, $\emptyset$은 원소가 하나인 모노이드가 알아보므로 $|\operatorname{Syn}(\emptyset)| = 1$이다. $1 < 2 \cdot 2$이다.
:::

:::exercise[구문 모노이드가 군인 언어]
$L$이 $\Sigma$ 위의 정규언어이고 $\mathcal{A}_L$이 $L$의 왼쪽 몫 오토마톤이라 하자.

1. $\operatorname{Syn}(L)$이 군인 것은 정확히, 모든 글자 $a \in \Sigma$에서 $\mathcal{A}_L$의 함수 $\delta_a : \mathcal{Q}_L \to \mathcal{Q}_L$이 전단사일 때임을 보여라.
2. $\Sigma \ne \emptyset$이고 $L$이 공집합이 아닌 유한 언어이면 $\operatorname{Syn}(L)$은 군이 아님을 보여라.
:::

:::solution
$T = T(\mathcal{A}_L)$, $Q = \mathcal{Q}_L$로 쓰자. [[syntactic-monoid-is-the-smallest|구문 모노이드의 최소성]]의 (3)에 의해 모노이드 동형사상 $T \to \operatorname{Syn}(L)$이 있다. [[monoid|모노이드]]의 (4)와 (5)(iv)에 의해 동형사상과 그 역함수는 가역원을 가역원으로 보내므로, 같은 항목의 (5)(iii)에 의해 $\operatorname{Syn}(L)$이 군인 것은 정확히 $T$가 군일 때이다.

**1.** *$T$가 군일 때.* $a \in \Sigma$라 하자. $\delta_a$의 역원을 $g \in T$라 하면 [[transition-monoid|전이 모노이드]]의 (2)의 곱의 정의에 의해 $g \circ \delta_a = \delta_a \cdot g = i_Q$이고 $\delta_a \circ g = g \cdot \delta_a = i_Q$이다. 앞의 등식에서 $\delta_a(p) = \delta_a(q)$이면 $p = q$이고, 뒤의 등식에서 모든 $q$는 $\delta_a(g(q))$이다. 따라서 $\delta_a$는 [[injective-surjective-bijective|전단사]]이다.

*모든 $\delta_a$가 전단사일 때.* $f \in T$라 하면 $f = \delta_w$인 $w$가 있다. 전이 모노이드의 (1)에 의해 $\delta_w$는 글자의 함수를 차례로 합성한 것이므로 전단사이다($w = \varepsilon$이면 항등함수이다). 전이 모노이드의 (3)에 의해 $T$는 유한집합이고, $t = 0, 1, \dots, |T|$의 $|T| + 1$개의 번호마다 $\delta_{w^t}$는 $T$의 원소이다. [[pigeonhole-principle|비둘기집 원리]]의 (2)에 의해 $\delta_{w^i} = \delta_{w^j}$이고 $0 \le i < j$인 $i$, $j$가 있다. $k = j - i \ge 1$이라 하면 $w^j = w^k w^i$이므로 모든 $q \in Q$에서
$$
\delta_{w^i}(\delta_{w^k}(q)) = \delta_{w^j}(q) = \delta_{w^i}(q)
$$
이다. $\delta_{w^i}$는 단사이므로 $\delta_{w^k}(q) = q$, 곧 $\delta_{w^k} = i_Q$이다. $g = \delta_{w^{k-1}} \in T$로 두면
$$
f \cdot g = \delta_{w^k} = i_Q = g \cdot f
$$
이다. 따라서 $T$의 모든 원소가 역원을 갖고, 모노이드의 (5)(iii)에 의해 $T$는 군이다.

**2.** $a \in \Sigma$를 하나 잡고, $L$의 단어의 길이 가운데 가장 큰 것을 $l$, 길이가 $l$인 $L$의 단어 하나를 $w$라 하자. $w^{-1}L$에는 $\varepsilon$이 있고, $v \ne \varepsilon$이면 $|wv| > l$이므로 $wv \notin L$이다. 곧 $w^{-1}L = \{\varepsilon\}$이고, 이것은 $\mathcal{Q}_L$의 원소이다. 또 $(wa)^{-1}L = \emptyset$이므로 $\emptyset$도 $\mathcal{Q}_L$의 원소이다. [[myhill-nerode-theorem|마이힐–네로드 정리]]의 (2)에 의해
$$
\begin{aligned}
\delta_a(\{\varepsilon\}) &= a^{-1}\{\varepsilon\} = \emptyset, \\
\delta_a(\emptyset) &= a^{-1}\emptyset = \emptyset
\end{aligned}
$$
이다. $\{\varepsilon\} \ne \emptyset$이므로 $\delta_a$는 단사가 아니고, 1에 의해 $\operatorname{Syn}(L)$은 군이 아니다.
:::

:::exercise[끝에 이어진 a의 개수로 정한 언어의 단어 세기]
$\Sigma = \{a, b\}$이고, 끝에 이어진 $a$의 개수가 $3$의 배수인 단어 전체의 언어를 $L$이라 하자. 길이가 $m$인 $L$의 단어의 개수를 $a_m$, 그 생성함수를 $A$라 하자.

1. 모든 $m \ge 0$에서 $a_{m+3} = 2^{m+2} + a_m$임을 보이고, $a_0, \dots, a_7$을 구하라.
2. $\mathbb{R}[[X]]$에서
   $$
   \begin{aligned}
   A = {}&(1 - X)(1 - 2X)^{-1} \\
   &\cdot (1 - X^3)^{-1}
   \end{aligned}
   $$
   임을 보여라.
3. 앞의 문제 '전이 모노이드의 원소 찾기'의 오토마톤에서 정규언어의 생성함수의 행렬 $N$과 점화식을 구하고, 1에서 구한 값과 맞는지 확인하라.
:::

:::solution
**1.** 길이가 $m + 3$인 $L$의 단어 $w$에서 끝에 이어진 $a$의 개수를 $k$라 하자. $k = 0$인 것은 정확히 $w$가 $b$로 끝날 때이고($|w| \ge 1$이다), 그런 단어는 앞의 $m + 2$글자를 마음대로 정할 수 있으므로 $2^{m+2}$개이다. $k \ne 0$이면 $k \ge 3$이므로 $w = vaaa$이고 $|v| = m$이다. $v$의 끝에 이어진 $a$의 개수는 $k - 3$이므로 $3$의 배수이고 $v \in L$이다. 거꾸로 길이가 $m$인 $v \in L$마다 $vaaa$는 이런 단어이다. 따라서 이 경우는 $a_m$개이다. 두 경우는 함께 일어나지 않으므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 $a_{m+3} = 2^{m+2} + a_m$이다.

$\varepsilon$은 $L$의 단어이고, 길이가 $1$이면 $b$, 길이가 $2$이면 $ab$, $bb$가 $L$의 단어이므로 $a_0 = 1$, $a_1 = 1$, $a_2 = 2$이다. 그 뒤는
$$
\begin{aligned}
a_3 &= 4 + 1 = 5, \\
a_4 &= 8 + 1 = 9, \\
a_5 &= 16 + 2 = 18, \\
a_6 &= 32 + 5 = 37, \\
a_7 &= 64 + 9 = 73
\end{aligned}
$$
이다.

**2.** $B = (1 - X^3)A$라 하자. [[formal-power-series|형식적 멱급수환]]의 (4)에 의해 $B$의 계수는 $0, 1, 2$차에서 $a_0, a_1, a_2$, 곧 $1, 1, 2$이고, $m + 3$차에서 $a_{m+3} - a_m = 2^{m+2}$이다. 곧 $0$차 계수는 $1$이고 $n \ge 1$이면 $n$차 계수는 $2^{n-1}$이다. $(1 - 2X)B$의 계수는 $0$차에서 $1$, $1$차에서 $1 - 2 = -1$, $n \ge 2$차에서 $2^{n-1} - 2 \cdot 2^{n-2} = 0$이다. 따라서
$$
(1 - 2X)(1 - X^3)A = 1 - X
$$
이다. $1 - 2X$와 $1 - X^3$은 상수항이 $1$이므로 [[invertible-formal-power-series|형식적 멱급수의 역원]]의 (1)에 의해 가역이고, 두 역원을 곱하면 구하는 식이다.

**3.** 그 오토마톤의 언어는 $L$이다. 상태 $0, 1, 2$를 차례로 첫째, 둘째, 셋째로 놓으면, 상태마다 $a$로는 다음 상태로, $b$로는 $0$으로 가므로
$$
N = \begin{pmatrix} 1 & 1 & 0 \\ 1 & 0 & 1 \\ 2 & 0 & 0 \end{pmatrix}
$$
이다. 상태 $2$에서는 두 글자가 모두 $0$으로 간다. 특성다항식은 첫째 행으로 전개하면([[cofactor-expansion|여인수 전개]]의 (2))
$$
\begin{aligned}
p_N &= (1 - t)\,t^2 - 1 \cdot (-t - 2) \\
&= -t^3 + t^2 + t + 2
\end{aligned}
$$
이다. [[generating-function-of-a-regular-language|정규언어의 생성함수]]의 (2)에 의해 모든 $m \ge 0$에서 $2a_m + a_{m+1} + a_{m+2} - a_{m+3} = 0$, 곧
$$
a_{m+3} = a_{m+2} + a_{m+1} + 2a_m
$$
이다. $a_0, a_1, a_2 = 1, 1, 2$에서 시작하면 차례로 $2 + 1 + 2 = 5$, $5 + 2 + 2 = 9$, $9 + 5 + 4 = 18$, $18 + 9 + 10 = 37$, $37 + 18 + 18 = 73$이고 1의 값과 같다.
:::

:::exercise[길이의 빈틈으로 보는 정규언어가 아닌 언어]
1. $L$이 $\Sigma$ 위의 무한 언어이고, 모든 정수 $n \ge 1$에 대하여 길이가 $m, m + 1, \dots, m + n - 1$인 단어가 $L$에 하나도 없는 정수 $m \ge 0$이 있다고 하자. $L$이 정규언어가 아님을 보여라.
2. $a \ne b$일 때 $\{a^n b^{n^2} : n \ge 0\}$이 정규언어가 아님을 1로 보여라.
3. 1의 가정에서 "무한"을 빼면 결론이 틀리는 예를 들어라.
:::

:::solution
**1.** $L$이 정규언어라 하고, $L$을 받아들이는 결정적 유한 오토마톤의 상태가 $n$개라 하자. 처음 상태가 있으므로 $n \ge 1$이다. 가정에 의해 길이가 $m, \dots, m + n - 1$인 단어가 $L$에 없는 $m \ge 0$이 있다. [[counting-words-of-regular-languages|정규언어의 단어의 개수를 세는 예]]의 (3)에 의해 $L$에는 길이가 $m$ 이상인 단어가 없다. 그러면 [[formal-language|언어와 언어의 연산]]의 (2)(iii)에 의해 $L$은 유한집합이고, 가정에 어긋난다.

**2.** 이 언어의 단어 $a^n b^{n^2}$의 길이는 $l_n = n + n^2$이고
$$
\begin{aligned}
l_{n+1} - l_n &= 1 + (2n + 1) \\
&= 2n + 2 > 0
\end{aligned}
$$
이다. 길이가 계속 커지므로 언어는 무한집합이다. 정수 $n \ge 1$에 대하여 $m = l_n + 1$로 두면
$$
\begin{aligned}
m + n - 1 &= l_n + n \\
&< l_n + 2n + 2 = l_{n+1}
\end{aligned}
$$
이다. $l_0 < l_1 < l_2 < \cdots$이므로 길이가 $l_n$보다 크고 $l_{n+1}$보다 작은 단어는 이 언어에 없다. 따라서 길이가 $m, \dots, m + n - 1$인 단어가 없고, 1에 의해 이 언어는 정규언어가 아니다.

**3.** $L = \{\varepsilon\}$은 유한 언어이므로 [[finite-languages-are-regular|유한 언어는 정규언어이다]]의 (1)에 의해 정규언어이다. 모든 $n \ge 1$에서 $m = 1$로 두면 길이가 $1, \dots, n$인 단어가 $L$에 없다.
:::

:::exercise[별의 생성함수]
$\Sigma$ 위의 언어 $K$에 대하여 길이가 $n$인 $K$의 단어의 개수를 $n$차 계수로 갖는 생성함수를 $G_K \in \mathbb{R}[[X]]$로 쓰자. $L \subseteq \Sigma^*$이고 $\varepsilon \notin L$이며, $L^{\star}$의 $\varepsilon$이 아닌 단어 $w$마다 $w = uv$인 $u \in L$과 $v \in L^{\star}$의 쌍 $(u, v)$가 하나뿐이라 하자.

1. $G_{L^{\star}} = (1 - G_L)^{-1}$임을 보여라.
2. $\Sigma = \{a, b\}$이고 $L = \{a, bb\}$일 때, 길이가 $n$인 $L^{\star}$의 단어의 개수 $s_n$의 점화식을 구하고 $s_{10}$을 계산하라.
3. 쌍이 하나뿐이라는 가정을 빼면 1의 식이 틀릴 수 있음을 $L = \{a, aa\}$로 보여라.
:::

:::solution
**1.** $G_L$의 $n$차 계수를 $a_n$, $G_{L^{\star}}$의 $n$차 계수를 $s_n$이라 하자. $\varepsilon \notin L$이므로 $a_0 = 0$이고, $\varepsilon \in L^{\star}$이므로 $s_0 = 1$이다.

$n \ge 1$이라 하자. 길이가 $n$인 $L^{\star}$의 단어 $w$는 $\varepsilon$이 아니므로 [[formal-language|언어와 언어의 연산]]의 (3)에 의해 $w = uv$인 $u \in L$, $v \in L^{\star}$가 있고, 가정에 의해 그런 쌍은 하나뿐이다. 거꾸로 $u \in L$, $v \in L^{\star}$이면 같은 항목의 (4)에 의해 $uv \in L^{\star}$이다. 따라서 길이가 $n$인 $L^{\star}$의 단어는 $u \in L$, $v \in L^{\star}$, $|u| + |v| = n$인 쌍 $(u, v)$와 하나씩 짝지어진다. $|u| = k$인 쌍은 $a_k s_{n-k}$개이므로([[sum-over-a-finite-set|유한집합 위의 합]]의 (6)과 (7))
$$
s_n = \sum_{k=0}^{n} a_k s_{n-k}
$$
이다. 오른쪽은 [[formal-power-series|형식적 멱급수환]]의 곱의 정의에 의해 $G_L G_{L^{\star}}$의 $n$차 계수이다. $n = 0$에서는 $G_L G_{L^{\star}}$의 계수가 $a_0 s_0 = 0$이고 $s_0 = 1$이다. 모든 계수를 견주면
$$
G_{L^{\star}} = 1 + G_L G_{L^{\star}}
$$
이고, 곧 $(1 - G_L)G_{L^{\star}} = 1$이다. $\mathbb{R}[[X]]$는 가환환이므로 $G_{L^{\star}}$는 $1 - G_L$의 역원이다.

**2.** $w \in L^{\star}$이고 $w \ne \varepsilon$이라 하자. $w = uv$이고 $u \in L$이면, $w$의 첫 글자가 $a$일 때 $u = a$, $b$일 때 $u = bb$이다. $u$가 정해지면 $v$도 소거([[string-of-symbols|기호열]]의 (3)(iv))에 의해 정해진다. 따라서 가정이 성립한다. $G_L = X + X^2$이므로 1에 의해
$$
(1 - X - X^2)\,G_{L^{\star}} = 1
$$
이다. 계수를 견주면 $s_0 = 1$, $s_1 - s_0 = 0$이고, 모든 $n \ge 0$에서 $s_{n+2} = s_{n+1} + s_n$이다. $s_0$부터 차례로
$$
\begin{gathered}
1, 1, 2, 3, 5, 8, \\
13, 21, 34, 55, 89
\end{gathered}
$$
이므로 $s_{10} = 89$이다. $s_4 = 5$는 1단원의 연습문제에서 길이가 $4$인 단어를 직접 적은 것과 맞는다.

**3.** $L = \{a, aa\}$이면 $L^{\star} = \{a\}^{\star}$이므로 길이가 $2$인 $L^{\star}$의 단어는 $aa$ 하나이다. 그런데 $G_L = X + X^2$이므로 $(1 - G_L)^{-1}$의 $2$차 계수는 2에서 구한 $s_2 = 2$이다. $aa$를 $(a, a)$와 $(aa, \varepsilon)$의 두 가지로 나눌 수 있어 두 번 센 것이다.
:::
