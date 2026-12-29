---
written_by: Claude
status: reviewed
sources:
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Exercise 1.2.13, p. 14 — 문제 '행렬 전체와 대각합이 0인 행렬 전체'의 1과 겹친다(𝔤𝔩ₙ(k)의 중심이 스칼라 행렬 전체임을 보이게 한다)"
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Exercise 1.2.14, p. 14 — 문제 '미분 하나를 원소로 붙이기'의 1과 발상이 겹친다(출처는 리 대수 S에서 Der(I)로의 준동형으로 S × I에 괄호를 주고, 문제는 S가 1차원인 경우이다)"
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Exercise 1.2.12 (a), p. 13 — 문제 '괄호로 자신을 채우는 3차원 리 대수'와 발상이 겹친다(출처는 외적을 괄호로 하는 ℝ³과 𝔰𝔩₂가 단순인지, 표수 2에서 어떻게 되는지를 묻는다)"
added: 2026-12-29
---

:::exercise[3 × 3 행렬 네 개로 된 리 대수]
$F$가 체이고, $E_{i,j}$가 $(i, j)$ 성분만 $1$이고 나머지가 $0$인 $3 \times 3$ 행렬이라 하자. $D = E_{2,2}$, $P = E_{1,2}$, $Q = E_{2,3}$, $R = E_{1,3}$이라 하고 $L = \operatorname{span}_F(D, P, Q, R)$로 둔다.

1. $L$이 $\mathfrak{gl}_3(F)$의 부분 리 대수임을 보이고, $[L, L]$과 $Z(L)$을 구하라.
2. $C_L(P)$와 $N_L(\operatorname{span}_F(P))$를 구하라.
3. $Z(L)$은 $\{O\}$가 아니지만 $L/Z(L)$의 중심은 영벡터뿐임을 보여라.
:::

:::solution
$E_{i,j}E_{k,l}$은 $j = k$이면 $E_{i,l}$이고 $j \ne k$이면 $O$이다. 따라서
$$
\begin{aligned}
[D, P] &= -P, & [D, Q] &= Q, \\
[P, Q] &= R, & [D, R] &= O, \\
[P, R] &= O, & [Q, R] &= O
\end{aligned}
$$
이다.

**1.** 여섯 괄호가 모두 $L$에 속하므로 $L$은 부분 리 대수이다([[lie-algebra|리 대수]]의 (5)의 (iii)). [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]]의 (2)의 (iii)에 의해 $[L, L]$은 위의 괄호들이 생성하는 부분공간이다. 곧
$$
[L, L] = \operatorname{span}_F(P, Q, R)
$$
이다.

$x = tD + aP + bQ + cR$라 하자($t, a, b, c \in F$). 그러면
$$
\begin{aligned}
[x, P] &= -tP - bR, \\
[x, Q] &= tQ + aR
\end{aligned}
$$
이다. $x \in Z(L)$이면 $t = b = 0$이고 $a = 0$이다. 거꾸로 $R$는 네 행렬 모두와 교환한다. 따라서 $Z(L) = \operatorname{span}_F(R)$이다.

**2.** 위의 식에서 $[x, P] = O$인 것은 정확히 $t = b = 0$일 때이므로 $C_L(P) = \operatorname{span}_F(P, R)$이다. $[x, P] \in \operatorname{span}_F(P)$인 것은 정확히 $b = 0$일 때이므로
$$
N_L(\operatorname{span}_F(P)) = \operatorname{span}_F(D, P, R)
$$
이다.

**3.** $R \ne O$이므로 $Z(L) \ne \{O\}$이다. $x \in L$의 $L/Z(L)$에서의 잉여류를 $\bar{x}$로 쓰면 $\bar{D}, \bar{P}, \bar{Q}$는 $L/Z(L)$의 기저이고
$$
\begin{gathered}
[\bar{D}, \bar{P}] = -\bar{P}, \quad [\bar{D}, \bar{Q}] = \bar{Q}, \\
[\bar{P}, \bar{Q}] = \bar{R} = \bar{O}
\end{gathered}
$$
이다. $\bar{x} = t\bar{D} + a\bar{P} + b\bar{Q}$가 중심에 속한다고 하자. $[\bar{x}, \bar{P}] = -t\bar{P}$이므로 $t = 0$이다. $[\bar{D}, \bar{x}] = -a\bar{P} + b\bar{Q}$이므로 $a = b = 0$이다. 따라서 $\bar{x} = \bar{O}$이다.

$F$의 표수는 쓰지 않았다. $1 + 1 = 0$이면 $-P = P$일 뿐 계산은 그대로이다.
:::

:::exercise[1차원 아이디얼이 주는 범함수]
$F$가 체이고 $L$이 $F$ 위의 리 대수이며 $x \in L$, $x \ne 0_L$이라 하자. $L$의 차원에는 가정을 두지 않는다.

1. $\operatorname{span}_F(x)$가 $L$의 아이디얼인 것은 정확히 모든 $y \in L$에서 $[y, x] = \lambda(y)x$인 선형사상 $\lambda : L \to F$가 있을 때임을 보여라.
2. 1의 $\lambda$에 대하여 $[L, L] \subseteq \operatorname{Ker} \lambda$이고 $\operatorname{Ker} \lambda = C_L(x)$임을 보여라.
3. $[L, L] = L$이면 $L$의 $1$차원 아이디얼은 모두 $Z(L)$에 포함됨을 보여라. $[L, L] = L$이라는 가정을 빼면 거짓임을 보이는 예를 들어라.
:::

:::solution
**1.** 그런 $\lambda$가 있으면 $[y, x] \in \operatorname{span}_F(x)$이고, 괄호가 쌍선형이므로 $\operatorname{span}_F(x)$는 아이디얼이다.

거꾸로 $\operatorname{span}_F(x)$가 아이디얼이라 하자. $y \in L$마다 $[y, x] = \lambda(y)x$인 $\lambda(y) \in F$가 있고, $x \ne 0_L$이므로 하나뿐이다. $y, z \in L$, $c \in F$이면
$$
\begin{aligned}
\lambda(y + cz)x &= [y + cz, x] \\
&= \bigl(\lambda(y) + c\lambda(z)\bigr)x
\end{aligned}
$$
이므로 $\lambda$는 선형사상이다.

**2.** [[lie-algebra|리 대수]]의 (1)의 (ii)를 $[y, [z, x]]$에 쓰고 정리하면
$$
\begin{aligned}
[[y, z], x] &= [y, [z, x]] - [z, [y, x]] \\
&= \lambda(z)\lambda(y)x - \lambda(y)\lambda(z)x \\
&= 0_L
\end{aligned}
$$
이다. 따라서 $\lambda([y, z]) = 0$이다. $\operatorname{Ker} \lambda$는 부분공간이므로 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]]의 (2)의 (i)에 의해 $[L, L] \subseteq \operatorname{Ker} \lambda$이다. $x \ne 0_L$이므로 $\lambda(y) = 0$인 것은 정확히 $[y, x] = 0_L$일 때이고, 이것은 $y \in C_L(x)$라는 뜻이다.

**3.** $I$가 $1$차원 아이디얼이고 $x$가 $I$의 $0_L$ 아닌 원소이면 $I = \operatorname{span}_F(x)$이다. 2에서 $L = [L, L] \subseteq \operatorname{Ker} \lambda = C_L(x)$이므로 $x \in Z(L)$이고 $I \subseteq Z(L)$이다.

가정을 뺀 예로 $[x, y] = y$인 기저 $x, y$를 갖는 $2$차원 리 대수를 잡는다([[simple-lie-algebra|단순 리 대수]]의 (4)의 (ii), (iii)). $\operatorname{span}_F(y) = [L, L]$은 아이디얼이지만 $Z(L) = \{0_L\}$에 포함되지 않는다.
:::

:::exercise[대각선을 포함하는 부분 리 대수]
$F$가 체이고 $L$이 $F$ 위의 리 대수라 하자. 리 대수의 직합 $L \oplus L$의 원소를 $(x, y)$로 쓰고 $\Delta = \{(x, x) : x \in L\}$이라 하자. $L$의 아이디얼 $J$에 대하여
$$
P_J = \{(x, y) : x - y \in J\}
$$
로 둔다.

1. $P_J$가 $\Delta$를 포함하는 $L \oplus L$의 부분 리 대수임을 보여라.
2. $\Delta$를 포함하는 $L \oplus L$의 부분 리 대수 $P$마다 $P = P_J$인 $L$의 아이디얼 $J$가 정확히 하나 있음을 보여라.
3. $L$이 단순이면 $\Delta$를 포함하는 $L \oplus L$의 부분 리 대수는 $\Delta$와 $L \oplus L$ 둘뿐임을 보여라.
4. $\Delta$가 $L \oplus L$의 아이디얼인 것은 언제인가?
:::

:::solution
**1.** $(x, y)$를 $x - y$로 보내는 사상은 선형이고 $P_J$는 $J$의 원상이므로 부분공간이다. $x - x = 0_L \in J$이므로 $\Delta \subseteq P_J$이다. $(x, y), (x', y') \in P_J$이면 괄호는 $([x, x'], [y, y'])$이고
$$
\begin{aligned}
&[x, x'] - [y, y'] \\
&\quad = [x - y, x'] + [y, x' - y']
\end{aligned}
$$
이다. $J$가 아이디얼이므로 오른쪽 두 항은 $J$에 속한다. 따라서 $P_J$는 부분 리 대수이다.

**2.** $J = \{z \in L : (z, 0_L) \in P\}$라 하자. $J$는 부분공간이다. $w \in L$, $z \in J$이면 $(w, w) \in \Delta \subseteq P$이므로
$$
[(w, w), (z, 0_L)] = ([w, z], 0_L) \in P
$$
이다. 곧 $[w, z] \in J$이고 $J$는 $L$의 아이디얼이다.

$(x, y) \in L \oplus L$이라 하자. $(y, y) \in P$이므로 $(x, y) \in P$인 것은 정확히 $(x, y) - (y, y) = (x - y, 0_L) \in P$일 때이고, 이것은 $x - y \in J$라는 뜻이다. 따라서 $P = P_J$이다.

$J'$도 아이디얼이고 $P = P_{J'}$이면, $(z, 0_L) \in P$인 것은 정확히 $z \in J'$일 때이므로 $J' = J$이다.

**3.** $L$의 아이디얼은 $\{0_L\}$과 $L$뿐이다. $P_{\{0_L\}} = \Delta$이고 $P_L = L \oplus L$이므로 2에 의해 부분 리 대수는 이 둘뿐이다. $L \ne \{0_L\}$이므로 둘은 다르다.

**4.** 정확히 $L$이 가환일 때이다. $\Delta$가 아이디얼이면 모든 $w, x \in L$에서 $[(w, 0_L), (x, x)] = ([w, x], 0_L) \in \Delta$이므로 $[w, x] = 0_L$이다. 거꾸로 $L$이 가환이면 [[direct-sum-of-lie-algebras|리 대수의 직합]]의 (1)의 (i)에 의해 $L \oplus L$도 가환이고, 가환 리 대수에서는 모든 부분공간이 아이디얼이다([[lie-algebra|리 대수]]의 (5)의 (ii)).
:::

:::exercise[미분의 차원이 6인 3차원 리 대수]
$F$가 체이고 $L$이 기저 $p, q, z$를 갖는 $F$ 위의 $3$차원 리 대수이며
$$
[p, q] = z, \qquad [p, z] = [q, z] = 0_L
$$
이라 하자.

1. $D \in L(L, L)$이 미분인 것은 정확히 $a, b, c, d, e, f \in F$가 있어
   $$
   \begin{aligned}
   Dp &= ap + cq + ez, \\
   Dq &= bp + dq + fz, \\
   Dz &= (a + d)z
   \end{aligned}
   $$
   일 때임을 보여라. $\dim_F \operatorname{Der}(L)$은 얼마인가?
2. 1의 꼴의 미분이 내부 미분인 것은 정확히 $a = b = c = d = 0$일 때임을 보여라.
3. $\operatorname{Der}(L)/\operatorname{Ran} \operatorname{ad} \cong \mathfrak{gl}_2(F)$임을 보여라.
:::

:::solution
$x = \alpha p + \beta q + \gamma z$이면 $[x, p] = -\beta z$, $[x, q] = \alpha z$, $[x, z] = 0_L$이다. 따라서 $[L, L] = Z(L) = \operatorname{span}_F(z)$이다.

**1.** $D$가 미분이면 [[derivation-of-a-lie-algebra|리 대수의 미분]]의 (3)의 (i)에 의해 $[L, L]$이 $D$-불변이므로 $Dz \in \operatorname{span}_F(z)$이다. $Dp$와 $Dq$를 기저로 쓴 계수를 문제와 같이 두면
$$
\begin{aligned}
Dz &= D[p, q] = [Dp, q] + [p, Dq] \\
&= az + dz
\end{aligned}
$$
이다.

거꾸로 $D$가 문제의 꼴이라 하자. 리 대수의 미분의 (1)의 (ii)에 의해 세 쌍만 보면 된다. 쌍 $p, q$에서는 위의 계산이 등식이다. 쌍 $p, z$에서는 $D[p, z] = 0_L$이고, $z$와 $Dz$가 모두 $Z(L)$에 속하므로 $[Dp, z] + [p, Dz] = 0_L$이다. 쌍 $q, z$도 같다.

여섯 계수는 마음대로 고를 수 있고 $D$는 계수를 정하므로 $\dim_F \operatorname{Der}(L) = 6$이다.

**2.** 첫머리의 식에 의해 $\operatorname{ad}(x)$는 $p$를 $-\beta z$로, $q$를 $\alpha z$로, $z$를 $0_L$로 보낸다. 곧 $a = b = c = d = 0$이고 $e = -\beta$, $f = \alpha$인 미분이다. $\alpha$와 $\beta$는 마음대로 고를 수 있으므로 $a = b = c = d = 0$인 미분은 모두 내부 미분이다.

**3.** $Z(L)$은 $D$-불변인 아이디얼이므로 $D$는 $L/Z(L)$에 사상 $\bar{D}$를 유도한다(리 대수의 미분의 (3)의 (ii), (v)). $D$, $D'$이 미분이면 $D \circ D'$이 유도하는 사상은 $\bar{D} \circ \bar{D'}$이므로, $[D, D']$이 유도하는 사상은 $[\bar{D}, \bar{D'}]$이다. $L/Z(L)$의 기저 $p + Z(L), q + Z(L)$에 관한 $\bar{D}$의 행렬은
$$
\begin{pmatrix} a & b \\ c & d \end{pmatrix}
$$
이다. 따라서 $D$를 이 행렬로 보내는 함수는 리 대수 준동형 $\operatorname{Der}(L) \to \mathfrak{gl}_2(F)$이다. 1에 의해 전사이고, 2에 의해 핵은 $\operatorname{Ran} \operatorname{ad}$이다. [[homomorphism-theorems-for-lie-algebras|리 대수의 준동형 정리와 동형 정리]]의 (2)에서 결론을 얻는다. 차원도 $6 - 2 = 4$로 맞는다.
:::

:::exercise[미분 하나를 원소로 붙이기]
$F$가 체이고 $M$이 $F$ 위의 리 대수이며 $D \in \operatorname{Der}(M)$이라 하자. $M$의 차원에는 가정을 두지 않는다. 벡터공간 $L = F \oplus M$의 원소를 $(a, x)$로 쓰고
$$
\begin{aligned}
&[(a, x), (b, y)] \\
&\quad = (0, \, aDy - bDx + [x, y])
\end{aligned}
$$
로 정한다. $M' = \{(0, x) : x \in M\}$이라 하자.

1. $L$이 리 대수이고 $M'$이 $M$과 리 대수로서 동형인 $L$의 아이디얼임을 보여라.
2. $L$이 $M'$과 어떤 아이디얼 $K$의 직합인 것은 정확히 $D$가 내부 미분일 때임을 보여라.
3. $M = F$이고 $D = i_F$이면 $L$은 어떤 리 대수인가? 이때 2는 무엇을 말하는가?
:::

:::solution
**1.** 괄호는 쌍선형이고, $[(a, x), (a, x)] = (0, aDx - aDx + [x, x])$은 영벡터이다. 야코비 항등식을 보자. $u, v, w \in L$에 대하여
$$
\begin{aligned}
J(u, v, w) &= [u, [v, w]] + [v, [w, u]] \\
&\quad + [w, [u, v]]
\end{aligned}
$$
라 하면 $J$는 변수마다 선형이고 $J(u, v, w) = J(v, w, u)$이다. 또 $[v, u] = -[u, v]$이므로 $J(u, u, w) = [u, [u, w]] + [u, [w, u]]$은 영벡터이다. 따라서 세 변수 가운데 둘이 같으면 $J$는 영벡터이다.

$\delta = (1, 0_M)$이라 하면 모든 원소는 $\delta$의 스칼라배와 $M'$의 원소의 합이다. $J$를 펼치면 $\delta$가 두 번 이상 나오는 항은 영벡터이므로, 세 변수가 모두 $M'$에 있는 경우와 $\delta$가 꼭 한 번 나오는 경우만 보면 된다. 앞의 경우는 $M$의 야코비 항등식이다. 뒤의 경우는 순환 대칭에 의해 $\delta$를 첫 변수로 두어도 된다. $u = \delta$, $v = (0, x)$, $w = (0, y)$이면 $J(u, v, w)$의 둘째 성분은
$$
\begin{aligned}
&D[x, y] + [x, -Dy] + [y, Dx] \\
&\quad = D[x, y] - [x, Dy] - [Dx, y] \\
&\quad = 0_M
\end{aligned}
$$
이다. 따라서 $L$은 리 대수이다.

모든 괄호의 첫 성분이 $0$이므로 $[L, L] \subseteq M'$이고 $M'$은 아이디얼이다([[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]]의 (2)의 (vi)). $[(0, x), (0, y)] = (0, [x, y])$이므로 $x$를 $(0, x)$로 보내는 함수는 $M$에서 $M'$으로의 리 대수의 동형사상이다.

**2.** *$D$가 내부 미분일 때.* $D = \operatorname{ad}(m)$이라 하고 $k = (1, -m)$, $K = \operatorname{span}_F(k)$로 두자. 모든 $y \in M$에서
$$
[k, (0, y)] = (0, Dy - [m, y])
$$
은 영벡터이다. $K$는 $1$차원이므로 부분 리 대수이고, $k \notin M'$이므로 벡터공간 $L$은 $K$, $M'$의 내부 직합이다. [[direct-sum-of-lie-algebras|리 대수의 직합]]의 (6)에 의해 $L$은 아이디얼 $K$, $M'$의 직합이다.

*$L$이 $M'$과 아이디얼 $K$의 직합일 때.* $(1, 0_M) = k + m'$인 $k \in K$, $m' \in M'$이 있다. $k$의 첫 성분은 $1$이므로 $k = (1, -m)$인 $m \in M$이 있다. 리 대수의 직합의 (4)의 (i)에 의해 $[K, M']$은 영벡터뿐이므로, 모든 $y \in M$에서 $[k, (0, y)] = (0, Dy - [m, y])$은 영벡터이다. 따라서 $D = \operatorname{ad}(m)$이다.

**3.** $x = (1, 0)$, $y = (0, 1)$로 두면 $[x, y] = (0, D1) = y$이다. 곧 $L$은 가환이 아닌 $2$차원 리 대수이다. $F$는 가환이므로 내부 미분은 영사상뿐이고 $i_F$는 내부 미분이 아니다. 따라서 $L$은 $M' = \operatorname{span}_F(y)$와 다른 아이디얼의 직합이 아니다.
:::

:::exercise[행렬 전체와 대각합이 0인 행렬 전체]
$F$가 체이고 $n$이 자연수라 하자. $n \cdot 1$은 $F$의 원소 $1$을 $n$번 더한 것이다.

1. $Z(\mathfrak{gl}_n(F)) = \operatorname{span}_F(I_n)$임을 보여라.
2. $\mathfrak{gl}_n(F)$가 $\mathfrak{sl}_n(F)$와 어떤 아이디얼 $K$의 직합인 것은 정확히 $F$에서 $n \cdot 1 \ne 0$일 때임을 보여라.
3. $n \cdot 1 \ne 0$이면 $\mathfrak{gl}_n(F)/\operatorname{span}_F(I_n) \cong \mathfrak{sl}_n(F)$임을 보여라. $n = 2$이고 $1 + 1 = 0$이면 두 리 대수가 동형이 아님을 보여라.
:::

:::solution
$E_{j,k}$는 $(j, k)$ 성분만 $1$이고 나머지가 $0$인 $n \times n$ 행렬이다.

**1.** $I_n$의 스칼라배는 모든 행렬과 교환한다. 거꾸로 $A = (a_{j,k})$가 중심에 속한다고 하자. $j \ne k$이면 $AE_{j,k} = E_{j,k}A$이다. $AE_{j,k}$의 $k$번째 열은 $A$의 $j$번째 열이고 다른 열은 $0$이다. $E_{j,k}A$의 $j$번째 행은 $A$의 $k$번째 행이고 다른 행은 $0$이다. $i \ne j$일 때 $(i, k)$ 성분을 비교하면 $a_{i,j} = 0$이고, $(j, k)$ 성분을 비교하면 $a_{j,j} = a_{k,k}$이다. $n \ge 2$이면 모든 $j$에 대해 $k \ne j$인 $k$가 있으므로 $A = a_{1,1}I_n$이다. $n = 1$이면 모든 행렬이 $I_1$의 스칼라배이다.

**2.** 대각합은 $E_{1,1}$에서 $1$인 선형사상이므로 $\dim_F \mathfrak{sl}_n(F) = n^2 - 1$이다.

*$n \cdot 1 \ne 0$일 때.* $K = \operatorname{span}_F(I_n)$으로 둔다. $K$는 중심에 포함되므로 아이디얼이다. $\operatorname{tr} I_n = n \cdot 1 \ne 0$이므로 $K \cap \mathfrak{sl}_n(F) = \{O\}$이고, 차원의 합이 $n^2$이므로 $\mathfrak{gl}_n(F)$는 $\mathfrak{sl}_n(F)$, $K$의 직합이다.

*그런 $K$가 있을 때.* $\dim_F K = 1$이다. $K$는 아이디얼이고 괄호의 대각합은 $0$이므로([[lie-algebra|리 대수]]의 (6))
$$
[\mathfrak{gl}_n(F), K] \subseteq K \cap \mathfrak{sl}_n(F) = \{O\}
$$
이다. 곧 $K$는 중심에 포함되고, 1에 의해 $K = \operatorname{span}_F(I_n)$이다. $I_n \notin \mathfrak{sl}_n(F)$이므로 $n \cdot 1 = \operatorname{tr} I_n \ne 0$이다.

$n = 1$이면 $1 \ne 0$이고, $\mathfrak{sl}_1(F) = \{O\}$, $K = \mathfrak{gl}_1(F)$이다.

**3.** $n \cdot 1 \ne 0$이면 2의 직합에 [[direct-sum-of-lie-algebras|리 대수의 직합]]의 (5)를 쓴다.

$n = 2$이고 $1 + 1 = 0$이라 하자. $\mathfrak{sl}_2(F)$의 기저는 $E_{1,2}, E_{2,1}, I_2$이고 $[E_{1,2}, E_{2,1}] = E_{1,1} - E_{2,2} = I_2$이므로 $[\mathfrak{sl}_2(F), \mathfrak{sl}_2(F)] = \operatorname{span}_F(I_2)$는 $1$차원이다. 한편 $\mathfrak{gl}_2(F)/\operatorname{span}_F(I_2)$의 기저는 $E_{1,1}$, $E_{1,2}$, $E_{2,1}$의 잉여류 $\bar{h}, \bar{e}, \bar{f}$이고
$$
\begin{gathered}
[\bar{h}, \bar{e}] = \bar{e}, \quad [\bar{h}, \bar{f}] = -\bar{f}, \\
[\bar{e}, \bar{f}] = \bar{O}
\end{gathered}
$$
이다. 괄호 전체가 생성하는 부분공간은 $\operatorname{span}_F(\bar{e}, \bar{f})$이고 $2$차원이다. 동형사상 $\varphi$는 $[L, L]$을 $[L', L']$로 보내므로([[homomorphism-theorems-for-lie-algebras|리 대수의 준동형 정리와 동형 정리]]의 (5)의 (iii)) 두 리 대수는 동형이 아니다.
:::

:::exercise[괄호로 자신을 채우는 3차원 리 대수]
$F$가 체라 하자.

1. $L$이 $F$ 위의 $3$차원 리 대수이고 $[L, L] = L$이면 $L$은 단순임을 보여라.
2. $x, y, z$를 기저로 하는 $3$차원 벡터공간 $L$에
   $$
   \begin{gathered}
   [x, y] = z, \quad [y, z] = x, \\
   [z, x] = y
   \end{gathered}
   $$
   인 리 대수의 구조가 있음을 보이고, $L$이 $F$의 표수에 상관없이 단순임을 보여라.
3. $F$에서 $1 + 1 = 0$이면 2의 $L$은 $\mathfrak{sl}_2(F)$와 동형이 아님을 보여라.
:::

:::solution
**1.** $L \ne \{0_L\}$이고 $[L, L] = L$이므로 $L$은 가환이 아니다. $I$가 $\{0_L\}$도 $L$도 아닌 아이디얼이라 하자. $Q = L/I$의 차원은 $1$이거나 $2$이다. [[quotient-lie-algebra|몫 리 대수]]의 (4)의 (i)에 의해 $[Q, Q] = \pi_I([L, L]) = Q$이다. 그런데 $\dim_F Q = 1$이면 $Q$는 가환이라 $[Q, Q]$는 $0$차원이고, $\dim_F Q = 2$이면 $Q$가 가환이거나 $[Q, Q]$가 $1$차원이다([[simple-lie-algebra|단순 리 대수]]의 (4)의 (i), (ii)). 어느 경우에도 $[Q, Q] \ne Q$이므로 모순이다. 따라서 $L$은 단순이다.

**2.** $u = u_1x + u_2y + u_3z$, $v = v_1x + v_2y + v_3z$에 대하여
$$
\begin{aligned}
[u, v] &= (u_2v_3 - u_3v_2)x \\
&\quad + (u_3v_1 - u_1v_3)y \\
&\quad + (u_1v_2 - u_2v_1)z
\end{aligned}
$$
로 정한다. 이 괄호는 쌍선형이고 $[u, u] = 0_L$이며 문제의 세 등식을 만족한다. 야코비 항등식의 왼쪽
$$
[u, [v, w]] + [v, [w, u]] + [w, [u, v]]
$$
는 변수마다 선형이고, 두 변수가 같으면 $0_L$이다($u = v$이면 $[u, [u, w]] + [u, [w, u]] = 0_L$이고, 순환 대칭이므로 다른 두 경우도 같다). 따라서 $0_L$이 아닐 수 있는 것은 서로 다른 세 기저 벡터를 넣을 때뿐이다. 두 변수의 합을 두 자리에 넣어 펼치면 두 변수를 바꿀 때 부호만 바뀌므로 $u = x$, $v = y$, $w = z$만 보면 되고, 그 값은 $[x, x] + [y, y] + [z, z] = 0_L$이다.

$x, y, z$가 모두 괄호의 값이므로 $[L, L] = L$이고, 1에 의해 $L$은 단순이다.

**3.** 단순 리 대수의 (5)에 의해 $1 + 1 = 0$이면 $\mathfrak{sl}_2(F)$는 단순이 아니다. 동형인 두 리 대수는 한쪽이 단순이면 다른 쪽도 단순이므로(단순 리 대수의 (2)의 (ii)) 둘은 동형이 아니다.
:::
