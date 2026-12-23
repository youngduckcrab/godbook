---
written_by: Claude
status: reviewed
sources:
  - ref: kauffman-knot-diagrammatics
    loc: "7.3절, pp. 73–74 — 문제 '위와 아래만 맞바꾸기'와 닮은 발상. 출처는 교차점 하나를 'virtualization' 한 다이어그램과 그 교차점을 바꾼 다이어그램의 존스 다항식이 같다는 것을 적고, 이것으로 존스 다항식이 1 인 자명하지 않은 가상 매듭을 만든다. 출처는 자명하지 않다는 것을 involutory quandle 로 보이고, 이 문제는 3-색칠로 보인다."
  - ref: przytycki-graphs-and-links
    loc: "V장 3절, Corollary V.3.7 과 증명, p. 45 — 문제 '성분 하나만 뒤집기'와 같은 발상. 출처는 성분 하나를 뒤집은 연환의 존스 다항식이 t 의 거듭제곱 배라는 것을 연결수로 적는다."
added: 2026-12-23
---

:::exercise[$\delta$로 나누어지는 대칭인 로랑 다항식]
정수 $n \ge 0$에 대하여 $\mathbb{Z}[A^{\pm 1}]$의 원소 $p_n = A^{2n} + A^{-2n}$을 생각하자. $\delta = -A^2 - A^{-2}$이다.

1. $n \ge 1$이면 $p_{n+1} + p_{n-1} = -\delta p_n$임을 보여라.
2. $p_n = \delta g$인 $g \in \mathbb{Z}[A^{\pm 1}]$이 있는 것은 정확히 $n$이 홀수일 때임을 보여라.
3. $p_3 = \delta g$인 $g$를 구하고, $p_3 = \delta^2 h$인 $h \in \mathbb{Z}[A^{\pm 1}]$은 없음을 보여라.
:::

:::solution
**1.** $-\delta p_n = (A^2 + A^{-2})(A^{2n} + A^{-2n})$을 전개하면
$$
\begin{aligned}
&A^{2n+2} + A^{-2n+2} \\
&\quad + A^{2n-2} + A^{-2n-2}
\end{aligned}
$$
이고, 첫째 항과 넷째 항의 합이 $p_{n+1}$, 나머지 두 항의 합이 $p_{n-1}$이다.

**2.** 1에 의해 $n \ge 1$일 때 $p_{n+1} = \delta \cdot (-p_n) - p_{n-1}$이다. 그러므로 $p_{n+1}$이 $\delta$의 배수인 것은 정확히 $p_{n-1}$이 $\delta$의 배수일 때이다. 첨자를 $2$씩 줄이면, $n$이 홀수일 때는 $p_1$이, 짝수일 때는 $p_0$이 $\delta$의 배수인지를 보면 된다.

$p_1 = A^2 + A^{-2} = \delta \cdot (-1)$이므로 홀수 $n$에서는 배수이다. $p_0 = 2$이다. $2 = \delta g$라 하면 $g \ne 0$이고, [[laurent-polynomial-ring|로랑 다항식환]]의 (8)의 (i)에 의해 $\operatorname{width} 2 = \operatorname{width} \delta + \operatorname{width} g \ge 4$이다. 그런데 $\operatorname{width} 2 = 0$이므로 그런 $g$는 없다. 따라서 짝수 $n$에서는 배수가 아니다.

**3.** 1에 $n = 1$과 $n = 2$를 넣으면 $p_2 = -\delta p_1 - p_0 = \delta^2 - 2$이고
$$
\begin{aligned}
p_3 &= -\delta p_2 - p_1 \\
&= -\delta^3 + 2\delta + \delta = \delta(3 - \delta^2)
\end{aligned}
$$
이다. $g = 3 - \delta^2$이다. $p_3 = \delta^2 h$라 하면 로랑 다항식환의 (8)의 (i)에 의해 $\mathbb{Z}[A^{\pm 1}]$이 정역이므로 $\delta$를 지워 $3 - \delta^2 = \delta h$, 곧 $3 = \delta(h + \delta)$를 얻는다. 왼쪽의 폭은 $0$이고 오른쪽의 폭은 $4$ 이상이므로 이런 $h$는 없다.
:::

:::exercise[교차점이 셋인 매듭 다이어그램의 여덟 상태]
코드가 다음과 같은 다이어그램을 $D$라 하자.

> O1+ O2− U1+ O3+ U2− U3+

1. 여덟 상태의 원의 개수를 구하고 $\langle D \rangle_{\mathrm K}$와 $\mathsf{Jo}_D$를 구하여라.
2. $D$는 자명한 매듭 다이어그램이 아니고, $D^-$와도 동치가 아님을 보여라.
3. 모든 $n \ge 1$에서 $D$는 $T_n$과도 $T_n^-$와도 동치가 아님을 보여라. $T_n$은 [[jones-polynomial-examples|존스 다항식의 계산]]의 다이어그램이다.
:::

:::solution
**1.** [[unoriented-diagram-and-smoothing|방향을 잊은 다이어그램과 풀기]]의 (4)로 센다. 변은 $1_o$, $2_o$, $1_u$, $3_o$, $2_u$, $3_u$이고, 통과로 들어오는 변은 코드에서 바로 앞의 통과이다. 교차점마다 잇는 두 쌍은 다음과 같다. $2$의 부호만 $-1$이므로 $2$에서는 B-풀기가 방향대로 푸는 것이다.

| 교차점 | 값이 $1$ | 값이 $-1$ |
|---|---|---|
| 1 | $(3_u, 1_u)$, $(2_o, 1_o)$ | $(3_u, 2_o)$, $(1_o, 1_u)$ |
| 2 | $(1_o, 3_o)$, $(2_o, 2_u)$ | $(1_o, 2_u)$, $(3_o, 2_o)$ |
| 3 | $(1_u, 3_u)$, $(2_u, 3_o)$ | $(1_u, 2_u)$, $(3_o, 3_u)$ |

상태를 $s(1)$, $s(2)$, $s(3)$의 부호로 적으면 원의 개수는 다음과 같다. 예컨대 $+++$에서는 류가 $\{1_u, 3_u\}$와 $\{1_o, 2_o, 3_o, 2_u\}$이고, $---$에서는 $\{3_u, 2_o, 3_o\}$와 $\{1_o, 1_u, 2_u\}$이다.

| 상태 | $+++$ | $++-$ | $+-+$ | $-++$ |
|---|---|---|---|---|
| 원 | $2$ | $1$ | $2$ | $1$ |

| 상태 | $+--$ | $-+-$ | $--+$ | $---$ |
|---|---|---|---|---|
| 원 | $1$ | $1$ | $1$ | $2$ |

그러므로
$$
\begin{aligned}
&\langle D \rangle_{\mathrm K} \\
&\ = A^3\delta + A(2 + \delta) + 3A^{-1} + A^{-3}\delta \\
&\ = -A^5 - A^3 + A + A^{-1} - A^{-5}
\end{aligned}
$$
이다. 꼬임수는 $1$이므로 $-A^{-3}$을 곱해
$$
\mathsf{Jo}_D = A^2 + 1 - A^{-2} - A^{-4} + A^{-8}
$$
을 얻는다. 계수의 합은 $1$이고, 이것은 성분이 하나일 때 [[jones-polynomial-properties|존스 다항식의 성질]]의 (4)가 말하는 값이다.

**2.** $\mathsf{Jo}_D \ne 1$이므로 [[jones-polynomial|존스 다항식]]의 (3)에 의해 자명한 매듭 다이어그램이 아니다. $\mathsf{Jo}_D$의 최고차수는 $2$이고 최저차수는 $-8$이므로, $A$에 $A^{-1}$을 대입하면 최고차수가 $8$이 되어 다른 다항식이다. 존스 다항식의 성질의 (1)의 (iii)에 의해 $D$는 $D^-$와 동치가 아니다.

**3.** $n = 1$이면 $T_1$과 $T_1^-$는 R1로 $\bigcirc$가 되므로 2에 의해 $D$와 동치가 아니다. $n \ge 2$라 하자. 존스 다항식의 계산의 (1)에 의해 $\mathsf{Jo}_{T_n}$의 최고차수는 $-2(n-1) < 0$인데 $\mathsf{Jo}_D$의 최고차수는 $2$이다. 존스 다항식의 성질의 (1)의 (ii)에 의해 $\mathsf{Jo}_{T_n^-}$의 최저차수는 $2(n-1) > 0$인데 $\mathsf{Jo}_D$의 최저차수는 $-8$이다. 존스 다항식의 (1)에 의해 둘 다 $D$와 동치가 아니다.
:::

:::exercise[위와 아래만 맞바꾸기]
$D = (C, \varepsilon, \nu, k)$가 다이어그램이고 $S \subseteq C$라 하자. $\tau_S$는 $c \in S$마다 $c_o$와 $c_u$를 맞바꾸고 나머지 통과를 그대로 두는 치환이다. $D' = (C, \varepsilon, \tau_S \nu \tau_S, k)$로 두자. 코드에서 말하면 $S$의 이름이 적힌 마디에서 O와 U만 맞바꾸고 부호는 그대로 둔 것이다. [[mirror-reverse-crossing-change|거울상, 뒤집기, 교차점 바꾸기]]의 $D^{\times S}$와는 부호가 다르다.

1. 모든 상태 $s$에서 $|sD'| = |sD|$임을 보이고, $\mathsf{Jo}_{D'} = \mathsf{Jo}_D$임을 보여라.
2. 다음 코드의 다이어그램을 $E$라 하자. $\mathsf{Jo}_E = 1$임을 보여라.

   > O1− U2+ O3+ U1− O2+ U3+

3. $E$가 자명한 매듭 다이어그램이 아님을 보여라.
:::

:::solution
**1.** 변의 집합 사이의 전단사 $h : E_D \to E_{D'}$을, 통과 $p$에서 $h(p) = \tau_S(p)$이고 교차점 없는 원은 그대로 두는 것으로 정한다. $D$에서 통과 $q$로 들어오는 변을 $\operatorname{e}(q) = \nu^{-1}(q)$, $D'$에서 들어오는 변을 $\operatorname{e}'(q)$로 쓰면
$$
\begin{aligned}
\operatorname{e}'(q) &= \tau_S(\nu^{-1}(\tau_S(q))) \\
&= h(\operatorname{e}(\tau_S(q)))
\end{aligned}
$$
이고, $q$에서 나가는 변은 $q = h(\tau_S(q))$이다.

$s$가 상태이고 $c \in C$라 하자. [[unoriented-diagram-and-smoothing|방향을 잊은 다이어그램과 풀기]]의 (4)의 두 쌍을 견준다. $c \notin S$이면 $D'$의 두 쌍은 $D$의 두 쌍을 $h$로 옮긴 것이다. $c \in S$이면 $\tau_S$가 $c_o$와 $c_u$를 맞바꾸므로 다음과 같다.

- $s(c) = \varepsilon_c$일 때 $D'$의 쌍 $(\operatorname{e}'(c_o), c_u)$, $(\operatorname{e}'(c_u), c_o)$는 $D$의 쌍 $(\operatorname{e}(c_u), c_o)$, $(\operatorname{e}(c_o), c_u)$를 $h$로 옮긴 것이다.
- $s(c) = -\varepsilon_c$일 때 $D'$의 쌍 $(\operatorname{e}'(c_o), \operatorname{e}'(c_u))$, $(c_o, c_u)$는 $(\operatorname{e}(c_u), \operatorname{e}(c_o))$, $(c_u, c_o)$를 $h$로 옮긴 것이다.

두 경우 모두 $D$의 두 쌍에서 쌍의 차례나 쌍 안의 차례만 바뀌었다. 이어져 있다는 관계는 쌍 안의 차례에 상관없으므로, 변 $e$와 $e'$이 $D$에서 이어져 있는 것과 $h(e)$와 $h(e')$이 $D'$에서 이어져 있는 것은 같은 조건이다. 따라서 $|sD'| = |sD|$이다. 상태의 지수는 $s$만으로 정해지므로 $\langle D' \rangle_{\mathrm K} = \langle D \rangle_{\mathrm K}$이다. 부호가 그대로이므로 꼬임수도 같고, $\mathsf{Jo}_{D'} = \mathsf{Jo}_D$이다.

**2.** $E$에서 $S = \{1\}$로 두고 O와 U만 맞바꾸면

> U1− U2+ O3+ O1− O2+ U3+

이다. $1$과 $2$는 부호가 다르고 위끼리, 아래끼리 이웃하므로 R2로 지우면 O3+ U3+이 남고, R1로 $\bigcirc$가 된다. 이 다이어그램의 존스 다항식은 [[jones-polynomial|존스 다항식]]의 (3)에 의해 $1$이고, 1에 의해 $\mathsf{Jo}_E = 1$이다.

**3.** [[fox-coloring|폭스 n-색칠]]의 두 조건에는 교차점의 부호가 나오지 않는다. $E$는 오른손 세잎매듭 O1+ U2+ O3+ U1+ O2+ U3+과 $\nu$가 같고 부호만 다르므로 $\operatorname{Fox}_3(E)$는 오른손 세잎매듭의 것과 같은 집합이고, [[tricoloring-examples|세잎매듭은 자명하지 않다]]의 (2)에 의해 원소가 $3 \cdot 3 = 9$개이다. $|\operatorname{Fox}_3(\bigcirc)| = 3$이므로 [[colorings-are-invariant|색칠의 수는 불변량이다]]의 (3)에 의해 $E$는 $\bigcirc$와 동치가 아니다. 존스 다항식이 $1$이라는 것만으로는 자명한 매듭 다이어그램이라고 말할 수 없다.
:::

:::exercise[성분 하나만 뒤집기]
$D = (C, \varepsilon, \nu, k)$가 다이어그램이고 $X$가 $\nu$의 한 궤도라 하자. $X$의 통과 $p$에서는 $\nu'(\nu(p)) = p$, $X$에 없는 통과에서는 $\nu'(p) = \nu(p)$로 치환 $\nu'$을 정한다. 두 통과 가운데 꼭 하나가 $X$에 있는 교차점의 집합을 $M$이라 하고, $c \in M$에서 $\varepsilon'_c = -\varepsilon_c$, $c \notin M$에서 $\varepsilon'_c = \varepsilon_c$로 둔다. $D' = (C, \varepsilon', \nu', k)$는 성분 $X$만 뒤집은 다이어그램이다. $\sigma = \sum_{c \in M} \varepsilon_c$라 하자.

1. $\langle D' \rangle_{\mathrm K} = \langle D \rangle_{\mathrm K}$임을 보여라.
2. $\mathsf{Jo}_{D'} = A^{6\sigma}\, \mathsf{Jo}_D$임을 보여라.
3. $T_4$의 성분 하나만 뒤집은 다이어그램을 $E$라 하자. $\mathsf{Jo}_E$를 구하고, 모든 $n \ge 1$에서 $E$가 $T_n$과도 $T_n^-$와도 동치가 아님을 보여라.
:::

:::solution
**1.** 전단사 $h : E_D \to E_{D'}$을, $p \in X$이면 $h(p) = \nu(p)$, 나머지 변에서는 $h(p) = p$로 정한다. $p \in X$일 때 변 $p$는 $p$와 $\nu(p)$ 사이의 길이고, $D'$에서 같은 길은 $\nu(p)$에서 나와 $p$로 들어가기 때문이다. 통과 $q$로 들어오는 변을 $D$와 $D'$에서 각각 $\operatorname{e}(q)$, $\operatorname{e}'(q)$로 쓰자. $q \in X$이면
$$
\begin{aligned}
\operatorname{e}'(q) &= \nu(q) = h(q), \\
q &= \nu(\nu^{-1}(q)) = h(\operatorname{e}(q))
\end{aligned}
$$
이다. 곧 $X$의 통과에서는 들어오는 변과 나가는 변의 역할이 바뀐다. $q \notin X$이면 $\operatorname{e}'(q) = h(\operatorname{e}(q))$, $q = h(q)$로 역할이 그대로이다.

상태 $s$와 교차점 $c$를 잡고 [[unoriented-diagram-and-smoothing|방향을 잊은 다이어그램과 풀기]]의 (4)의 두 쌍을 견준다. $D$에서 $s(c) = \varepsilon_c$일 때의 두 쌍은 "한 통과로 들어오는 변과 다른 통과에서 나가는 변"이고, $s(c) = -\varepsilon_c$일 때의 두 쌍은 "들어오는 두 변"과 "나가는 두 변"이다.

- $c \notin M$이면 두 통과의 역할이 함께 바뀌거나 함께 그대로이다. 두 종류의 쌍은 각각 같은 종류의 쌍으로 옮겨지고, $\varepsilon'_c = \varepsilon_c$이다.
- $c \in M$이면 한 통과의 역할만 바뀐다. 이때 "들어오는 변과 다른 통과에서 나가는 변"의 두 쌍은 "들어오는 두 변"과 "나가는 두 변"의 쌍으로, 뒤의 것은 앞의 것으로 옮겨진다. $\varepsilon'_c = -\varepsilon_c$이므로 조건 $s(c) = \varepsilon_c$는 $s(c) = -\varepsilon'_c$이고, $D'$에서 $s$가 정하는 두 쌍과 맞는다.

그러므로 $h$는 $D$에서 $s$가 정하는 쌍들을 $D'$에서 $s$가 정하는 쌍들로, 쌍 안의 차례를 빼고 옮긴다. $|sD'| = |sD|$이고 지수는 $s$만으로 정해지므로 두 괄호는 같다.

**2.** 부호가 바뀌는 것은 $M$의 교차점뿐이므로 $\operatorname{wr}(D') = \operatorname{wr}(D) - 2\sigma$이다. 1에 의해
$$
\begin{aligned}
\mathsf{Jo}_{D'} &= (-A^3)^{-\operatorname{wr}(D) + 2\sigma} \langle D \rangle_{\mathrm K} \\
&= (-A^3)^{2\sigma}\, \mathsf{Jo}_D = A^{6\sigma}\, \mathsf{Jo}_D
\end{aligned}
$$
이다.

**3.** $T_4$는 부호가 모두 $1$이고 코드가 (O1+ U2+ O3+ U4+)(U1+ O2+ U3+ O4+)이므로 네 교차점이 모두 $M$에 있고 $\sigma = 4$이다. [[jones-polynomial-examples|존스 다항식의 계산]]의 (1)에 의해 $\mathsf{Jo}_{T_4} = -A^{-6} - A^{-14} + A^{-18} - A^{-22}$이므로
$$
\begin{aligned}
\mathsf{Jo}_E &= A^{24}\, \mathsf{Jo}_{T_4} \\
&= -A^{18} - A^{10} + A^6 - A^2
\end{aligned}
$$
이다. 같은 항목의 (1)에 의해 $n \ge 2$이면 $\mathsf{Jo}_{T_n}$의 최고차수는 $-2(n-1) < 0$이고, $n = 1$이면 $\mathsf{Jo}_{T_1} = 1$이다. $\mathsf{Jo}_E$의 최고차수는 $18$이므로 $E$는 $T_n$과 동치가 아니다. $n \ge 2$일 때 $\mathsf{Jo}_{T_n^-}$의 최저차수는 $2(n-1)$이고 최고차수는 $6n - 2$이다. $\mathsf{Jo}_E$와 같으려면 $2(n-1) = 2$에서 $n = 2$여야 하는데 그때 최고차수는 $10$이다. $\mathsf{Jo}_{T_1^-} = 1$이므로 $E$는 $T_n^-$와도 동치가 아니다.
:::

:::exercise[반대 방향으로 꼬인 두 가닥]
정수 $m \ge 0$에 대하여 교차점이 $1, \dots, 2m$과 $a$, $b$인 매듭 다이어그램 $K_m$을 다음 코드로 정한다. 첫 줄은 $1$부터 $2m$까지 O와 U가 번갈아 나오고, 셋째 줄은 $2m$부터 $1$까지 거꾸로 지난다. $1, \dots, 2m$의 부호는 $-1$, $a$와 $b$의 부호는 $1$이다.

> O1− U2− O3− U4− ⋯ O(2m−1)− U(2m)−
> O$a$+ U$b$+
> O(2m)− U(2m−1)− ⋯ O4− U3− O2− U1−
> O$b$+ U$a$+

$K_0$은 O$a$+ U$b$+ O$b$+ U$a$+이다.

1. $K_0$이 자명한 매듭 다이어그램임을 보여라.
2. $m \ge 1$일 때 [[skein-relation|존스 다항식의 스켕 관계]]를 교차점 $2m$에 써서 다음을 보여라.
   $$
   \begin{aligned}
   \mathsf{Jo}_{K_m} = {} & A^8\, \mathsf{Jo}_{K_{m-1}} \\
   & - A^4 + 1 \\
   & - A^{-4} + A^{-8}
   \end{aligned}
   $$
3. $m \ge 1$이면 $\operatorname{maxdeg} \mathsf{Jo}_{K_m} = 8m$이고 $\operatorname{mindeg} \mathsf{Jo}_{K_m} = -8$이며 두 계수는 모두 $1$임을 보여라. $\mathsf{Jo}_{K_2}$를 구하여라.
4. $m \ne l$이면 $K_m$과 $K_l$이 동치가 아니고, $m \ge 2$이면 $K_m$이 $K_m^-$와 동치가 아님을 보여라.
:::

:::solution
**1.** U$b$+ 바로 다음이 O$b$+이므로 R1로 $b$를 지우면 O$a$+ U$a$+가 남고, 다시 R1로 $\bigcirc$가 된다.

**2.** $2m$의 부호는 $-1$이므로 $K_m$을 $D_-$로 둔다.

*$D_+$.* $2m$을 바꾸면 첫 줄의 끝은 O(2m−1)− O(2m)+, 셋째 줄의 처음은 U(2m)+ U(2m−1)−이 된다. 두 교차점의 부호가 다르고 위끼리, 아래끼리 이웃하므로 R2로 지울 수 있고, 남는 것은 $K_{m-1}$이다. 따라서 $\mathsf{Jo}_{D_+} = \mathsf{Jo}_{K_{m-1}}$이다.

*$D_0$.* $2m$을 방향대로 풀면 $2m$의 아래 통과의 앞 통과 $(2m-1)_o$는 $(2m)_o$의 다음 통과였던 $(2m-1)_u$로 이어지고, $(2m)_o$의 앞 통과 $b_u$는 $(2m)_u$의 다음 통과였던 $a_o$로 이어진다. 코드로는

> (O1− U2− ⋯ O(2m−1)− U(2m−1)− ⋯ O2− U1− O$b$+ U$a$+)
> (O$a$+ U$b$+)

이다. $2m - 1$의 두 통과가 이웃하므로 R1로 지울 수 있고, 그러면 $2m - 2$의 두 통과가 이웃한다. 차례로 $1$까지 모두 지우면 (O$b$+ U$a$+)(O$a$+ U$b$+)가 남는데, 이것은 호프 연환 $T_2$와 동형이다. 그러므로 $\mathsf{Jo}_{D_0} = -A^{-2} - A^{-10}$이다.

스켕 관계의 (4)의 둘째 식에서 더해지는 항은
$$
\begin{aligned}
&(A^6 - A^2)(-A^{-2} - A^{-10}) \\
&\ = -A^4 - A^{-4} + 1 + A^{-8}
\end{aligned}
$$
이고, 원하는 식을 얻는다.

**3.** $m$에 대한 귀납으로 보인다. $m = 1$이면 $\mathsf{Jo}_{K_0} = 1$이므로
$$
\mathsf{Jo}_{K_1} = A^8 - A^4 + 1 - A^{-4} + A^{-8}
$$
이고 성립한다. $m \ge 2$이고 $m - 1$에서 성립한다고 하자. $A^8\,\mathsf{Jo}_{K_{m-1}}$은 최고차수가 $8m$, 최저차수가 $0$이고 최고차계수가 $1$이다. 더해지는 $-A^4 + 1 - A^{-4} + A^{-8}$은 최고차수가 $4$, 최저차수가 $-8$이고 $-8$차 계수가 $1$이다. $8m > 4$이고 $-8 < 0$이므로 [[laurent-polynomial-ring|로랑 다항식환]]의 (7)의 (v)에 의해 합의 최고차수는 $8m$, 최저차수는 $-8$이고 두 계수는 모두 $1$이다. $m = 2$이면
$$
\begin{aligned}
\mathsf{Jo}_{K_2} = {} & A^{16} - A^{12} + A^8 - 2A^4 \\
& + 2 - A^{-4} + A^{-8}
\end{aligned}
$$
이다.

**4.** $\mathsf{Jo}_{K_0} = 1$이고, $m \ge 1$이면 최고차수가 $8m$이므로 최고차수는 $m \ge 0$마다 서로 다르다. [[jones-polynomial|존스 다항식]]의 (1)에 의해 $m \ne l$이면 $K_m$과 $K_l$은 동치가 아니다. $m \ge 2$이면 [[jones-polynomial-properties|존스 다항식의 성질]]의 (1)의 (ii)에 의해 $\mathsf{Jo}_{K_m^-}$의 최고차수는 $8$이고 $8m > 8$이므로, $K_m$은 $K_m^-$와 동치가 아니다.
:::

:::exercise[두 T의 연결합]
$T_n$은 [[jones-polynomial-examples|존스 다항식의 계산]]의 다이어그램이다. 연결합에서는 한쪽의 교차점의 이름을 바꾸어 겹치지 않게 한다. 잇는 변은 무엇이어도 된다.

1. $m, n \ge 2$이고 $E$가 $T_m$과 $T_n$의 연결합이면, 모든 $l \ge 1$에서 $E$가 $T_l$과도 $T_l^-$와도 동치가 아님을 보여라.
2. $T_3$과 $T_7$의 연결합을 $E_1$, $T_5$ 둘의 연결합을 $E_2$라 하자. 둘 다 교차점이 $10$개인 매듭 다이어그램이고 존스 다항식의 최고차수와 최저차수가 서로 같음을 보여라. 그리고 $E_1$과 $E_2$가 동치가 아님을 보여라.
:::

:::solution
**1.** [[jones-polynomial-properties|존스 다항식의 성질]]의 (3)에 의해 $\mathsf{Jo}_E = \mathsf{Jo}_{T_m} \mathsf{Jo}_{T_n}$이다. 존스 다항식의 계산의 (1)과 [[laurent-polynomial-ring|로랑 다항식환]]의 (8)의 (i)에 의해
$$
\begin{aligned}
\operatorname{maxdeg} \mathsf{Jo}_E &= -2(m + n - 2), \\
\operatorname{mindeg} \mathsf{Jo}_E &= -6(m + n) + 4
\end{aligned}
$$
이다. $m + n \ge 4$이므로 최고차수는 $-4$ 이하이다. $\mathsf{Jo}_{T_1} = \mathsf{Jo}_{T_1^-} = 1$의 최고차수는 $0$이고, $l \ge 2$이면 $\mathsf{Jo}_{T_l^-}$의 최고차수는 $6l - 2 > 0$이므로 $E$는 $T_1$, $T_l^-$와 동치가 아니다. $l \ge 2$이고 $E \sim T_l$이라 하자. 최고차수를 견주면 $-2(l - 1) = -2(m + n - 2)$, 곧 $l = m + n - 1$이다. 그러면 $\mathsf{Jo}_{T_l}$의 최저차수는 $-6l + 2 = -6(m + n) + 8$이고 $\mathsf{Jo}_E$의 것보다 $4$ 크므로 모순이다.

**2.** [[connected-sum-of-diagrams|연결합]]의 (1)에 의해 둘 다 교차점이 $10$개이고, 성분의 수는 $1 + 1 - 1 = 1$이다. 1의 식에서 $m + n$이 $10$으로 같으므로 최고차수는 $-16$, 최저차수는 $-56$으로 같다.

$x = A^{-4}$으로 적으면 존스 다항식의 계산의 (1)의 괄호 안은 $P_n = 1 + \sum_{j=2}^{n} (-1)^j x^j$이고, $\mathsf{Jo}_{E_1}$과 $\mathsf{Jo}_{E_2}$는 각각 $P_3P_7$과 $P_5P_5$에 $(-A^{-2})^{8} = A^{-16}$을 곱한 것이다. $x^4$의 계수를 견준다. $P_n$에는 $x$의 항이 없으므로 $x^4$은 $x^0 \cdot x^4$, $x^2 \cdot x^2$, $x^4 \cdot x^0$에서만 나온다. $P_3 = 1 + x^2 - x^3$에는 $x^4$의 항이 없으므로 $P_3P_7$의 계수는 $1 + 1 = 2$이고, $P_5P_5$의 계수는 $1 + 1 + 1 = 3$이다. 두 존스 다항식의 $-32$차 계수가 $2$와 $3$으로 다르므로 [[jones-polynomial|존스 다항식]]의 (1)에 의해 $E_1$과 $E_2$는 동치가 아니다.
:::
