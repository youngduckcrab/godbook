---
written_by: Claude
status: reviewed
sources:
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Exercise 1.4.12, p. 25 — 문제 '표수 2의 4차원 가해 리 대수'과 발상이 겹친다(출처는 표수 2인 체 위의 2차원 가해 리 대수의 2차원 기약 표현을 주고, 문제는 그 표현의 공간을 가환 아이디얼로 붙인 리 대수의 [L, L]을 묻는다)"
added: 2026-12-29
---

:::exercise[선형사상 하나로 만든 가해 리 대수]
$F$가 체이고 $V$가 $F$ 위의 유한차원 벡터공간이며 $A \in L(V, V)$라 하자. 벡터공간 $L = F \oplus V$에
$$
[(a, v), (b, w)] = (0, \, aAw - bAv)
$$
로 괄호를 준다. $V' = \{(0, v) : v \in V\}$라 하자.

1. $L$이 가해 리 대수임을 보여라.
2. 모든 자연수 $k$에서 $L^{[k+1]} = \{(0, v) : v \in \operatorname{Ran} A^k\}$임을 보이고, $L$이 멱영 리 대수인 것은 정확히 $A$가 멱영사상일 때임을 보여라.
3. 자연수 $n$마다 $L^{[n]} \ne \{0_L\}$이고 $L^{[n+1]} = \{0_L\}$인 $n + 1$차원 리 대수를 하나 만들어라.
:::

:::solution
**1.** 괄호는 쌍선형이고 $[(a, v), (a, v)] = (0, aAv - aAv)$은 영벡터이다. $u_i = (a_i, v_i)$($i = 1, 2, 3$)라 하면 $[u_1, [u_2, u_3]]$의 둘째 성분은 $a_1a_2A^2v_3 - a_1a_3A^2v_2$이다. 번호를 순환시켜 세 개를 더하면
$$
\begin{aligned}
&a_1a_2A^2v_3 - a_1a_3A^2v_2 \\
&\quad + a_2a_3A^2v_1 - a_2a_1A^2v_3 \\
&\quad + a_3a_1A^2v_2 - a_3a_2A^2v_1 = 0_V
\end{aligned}
$$
이다. 따라서 $L$은 리 대수이다. $[L, L] \subseteq V'$이므로 $V'$은 아이디얼이고 $L/V'$은 가환이다([[quotient-lie-algebra|몫 리 대수]]의 (4)의 (ii)). $V'$도 가환이므로 [[solvable-lie-algebra|가해 리 대수]]의 (4)의 (ii)에 의해 $L$은 가해이다.

**2.** $k$에 관한 귀납법을 쓴다. $U$가 $V$의 부분공간이고 $U' = \{(0, u) : u \in U\}$이면 $[(a, v), (0, u)] = (0, aAu)$이므로
$$
[L, U'] = \{(0, Au) : u \in U\}
$$
이다. $U = V$이면 $[L, V'] = \{(0, v) : v \in \operatorname{Ran} A\}$이다. $[L, L]$은 $[L, V']$을 포함하고, 거꾸로 모든 괄호 $(0, A(aw - bv))$가 이 집합에 속하므로 $L^{[2]} = [L, V']$이다. 이것이 $k = 1$인 경우이다. $k$에서 성립하면 $U = \operatorname{Ran} A^k$로 두어 $k + 1$에서 성립한다.

따라서 $L^{[k+1]} = \{0_L\}$인 것은 정확히 $A^k = o$일 때이다. $L^{[1]} = \{0_L\}$인 경우는 없으므로($\dim_F L \ge 1$), $L$이 멱영인 것은 정확히 $A^k = o$인 자연수 $k$가 있을 때이다.

**3.** $V = F^n$이고 $A$가 $Ae_1 = 0_V$, $Ae_j = e_{j-1}$($2 \le j \le n$)인 선형사상이라 하자. $\dim_F L = n + 1$이다. $A^n = o$이므로 $L^{[n+1]} = \{0_L\}$이다. $n \ge 2$이면 $A^{n-1}e_n = e_1$이므로 $L^{[n]} \ne \{0_L\}$이다. $n = 1$이면 $L^{[1]} = L \ne \{0_L\}$이다.
:::

:::exercise[괄호 전체와 더해 채우는 부분공간]
$F$가 체이고 $L$이 $F$ 위의 멱영 리 대수라 하자. $L$의 차원에는 가정을 두지 않는다.

1. $U$가 $L$의 부분공간이고 $U + [L, L] = L$이면 $U$가 리 대수 $L$을 생성함을 보여라.
2. $L$이 유한차원이고 $\dim_F L \ge 2$이면 $\dim_F (L/[L, L]) \ge 2$임을 보여라.
3. 멱영을 가해로 바꾸면 1과 2가 모두 거짓이 됨을 보여라.
:::

:::solution
**1.** $U$가 생성하는 부분 리 대수를 $P$라 하자. 모든 자연수 $k$에서
$$
L^{[k]} \subseteq P^{[k]} + L^{[k+1]}
$$
임을 귀납법으로 보인다. $k = 1$이면 $L = U + L^{[2]}$이고 $U \subseteq P$이므로 성립한다. $k$에서 성립한다고 하자. $L = P + L^{[2]}$를 쓰면
$$
\begin{aligned}
L^{[k+1]} &= [L, L^{[k]}] \\
&\subseteq [L, P^{[k]}] + [L, L^{[k+1]}] \\
&\subseteq [P, P^{[k]}] + [L^{[2]}, P^{[k]}] \\
&\quad + L^{[k+2]}
\end{aligned}
$$
이다([[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]]의 (2)의 (ii)). $P^{[k]} \subseteq L^{[k]}$이므로 [[nilpotent-lie-algebra|멱영 리 대수]]의 (1)의 (iii)에 의해 $[L^{[2]}, P^{[k]}] \subseteq L^{[k+2]}$이다. $[P, P^{[k]}] = P^{[k+1]}$이므로 $k + 1$에서도 성립한다.

$P^{[k]} \subseteq P$이므로 $P + L^{[k]} \subseteq P + L^{[k+1]}$이다. $L = P + L^{[1]}$에서 시작해 되풀이하면 모든 $k$에서 $L = P + L^{[k]}$이다. $L^{[k]} = \{0_L\}$인 $k$를 넣으면 $L = P$이다.

**2.** $\dim_F (L/[L, L]) \le 1$이라 하자. 그러면 $L = \operatorname{span}_F(u) + [L, L]$인 $u \in L$이 있다. 1에 의해 $L$은 $\operatorname{span}_F(u)$가 생성하는 부분 리 대수이다. 그런데 $\operatorname{span}_F(u)$는 이미 부분 리 대수이므로 $L = \operatorname{span}_F(u)$이고 $\dim_F L \le 1$이다.

**3.** $L$이 $[x, y] = y$인 기저 $x, y$를 갖는 $2$차원 리 대수라 하자. $L$은 가해이고([[solvable-lie-algebra|가해 리 대수]]의 (2)) $[L, L] = \operatorname{span}_F(y)$이다. $U = \operatorname{span}_F(x)$이면 $U + [L, L] = L$이지만 $U$가 생성하는 부분 리 대수는 $U \ne L$이다. 또 $\dim_F (L/[L, L]) = 1$이다.
:::

:::exercise[가해 부분 리 대수의 차원의 한계]
$V$가 체 $F$ 위의 벡터공간이고 $\dim_F V = n \ge 1$이며 $M$이 $L(V, V)$의 부분 리 대수라 하자.

1. $M$의 모든 원소가 멱영사상이면 $\dim_F M \le \frac{1}{2}n(n - 1)$임을 보여라. $F$는 아무 체이다.
2. $F = \mathbb{C}$이고 $M$이 가해이면 $\dim_{\mathbb{C}} M \le \frac{1}{2}n(n + 1)$임을 보여라.
3. $\mathfrak{b}_n(\mathbb{C})$를 포함하는 $\mathfrak{gl}_n(\mathbb{C})$의 가해 부분 리 대수는 $\mathfrak{b}_n(\mathbb{C})$뿐임을 보여라.
4. 2의 부등식이 성립하지 않는 체 $F$와 $n$, $M$을 하나 찾아라.
:::

:::solution
$V$의 기저 $\mathcal{B}$를 고정하면 $T$를 $[T]_{\mathcal{B}}$로 보내는 함수 $L(V, V) \to M_{n \times n}(F)$는 단사 선형사상이다. $\mathfrak{b}_n(F)$와 $\mathfrak{n}_n(F)$의 차원은 [[triangular-matrix-lie-algebras|삼각행렬의 리 대수]]의 (1)에 있다.

**1.** [[engel-theorem|엥겔 정리]]의 (1)에 의해 $M$의 모든 원소의 행렬이 순위삼각인 기저 $\mathcal{B}$가 있다. $M$이 $\mathfrak{n}_n(F)$ 안으로 단사로 옮겨지므로 $\dim_F M \le \dim_F \mathfrak{n}_n(F) = \frac{1}{2}n(n - 1)$이다.

**2.** $T$를 $T$로 보내는 함수 $M \to L(V, V)$는 가해 리 대수 $M$의 표현이다. [[lie-theorem|리 정리]]의 (2)에 의해 $M$의 모든 원소의 행렬이 위삼각인 기저가 있으므로 $\dim_{\mathbb{C}} M \le \dim_{\mathbb{C}} \mathfrak{b}_n(\mathbb{C}) = \frac{1}{2}n(n + 1)$이다.

**3.** $\mathfrak{b}_n(\mathbb{C})$는 가해이다(삼각행렬의 리 대수의 (3)의 (ii)). $M \subseteq \mathfrak{gl}_n(\mathbb{C})$가 가해이고 $\mathfrak{b}_n(\mathbb{C}) \subseteq M$이라 하자. $A$를 $T_A$로 보내는 동형사상으로 $M$을 $L(\mathbb{C}^n, \mathbb{C}^n)$의 부분 리 대수로 옮기면 2에 의해 $\dim_{\mathbb{C}} M \le \dim_{\mathbb{C}} \mathfrak{b}_n(\mathbb{C})$이다. 따라서 $M = \mathfrak{b}_n(\mathbb{C})$이다.

**4.** $F$에서 $1 + 1 = 0$이고 $n = 2$이며 $M = L(F^2, F^2)$라 하자. 삼각행렬의 리 대수의 (5)에 의해 $M \cong \mathfrak{gl}_2(F)$는 가해이지만 $\dim_F M = 4 > 3$이다.
:::

:::exercise[블록 위삼각행렬의 리 대수의 근기]
$p$, $q$가 자연수이고 $L$이
$$
\begin{pmatrix} A & B \\ O & D \end{pmatrix}
$$
꼴의 $(p + q) \times (p + q)$ 복소행렬 전체라 하자. $A$는 $p \times p$, $B$는 $p \times q$, $D$는 $q \times q$ 행렬이다. 이 행렬을 $(A, B, D)$로 쓴다.

1. $L$이 $\mathfrak{gl}_{p+q}(\mathbb{C})$의 부분 리 대수이고 $N = \{(O, B, O)\}$가 $L$의 가환 아이디얼임을 보여라.
2. 다음을 보여라.
   $$
   \begin{aligned}
   &\operatorname{Rad} L \\
   &= \{(aI_p, B, dI_q) : a, d \in \mathbb{C}\}
   \end{aligned}
   $$
   여기서 $B$는 모든 $p \times q$ 행렬이다.
3. $L/\operatorname{Rad} L \cong \mathfrak{sl}_p(\mathbb{C}) \oplus \mathfrak{sl}_q(\mathbb{C})$임을 보여라. $L$이 가해인 것은 언제인가?
:::

:::solution
**1.** 블록끼리 곱하면
$$
\begin{aligned}
&(A, B, D)(A', B', D') \\
&\quad = (AA', \, AB' + BD', \, DD')
\end{aligned}
$$
이므로 $L$은 곱에 닫혀 있고, 따라서 괄호에도 닫혀 있다. 이 식에서
$$
\varphi(A, B, D) = (A, D)
$$
인 함수 $\varphi : L \to \mathfrak{gl}_p(\mathbb{C}) \oplus \mathfrak{gl}_q(\mathbb{C})$는 전사인 리 대수 준동형이고 핵은 $N$이다. 따라서 $N$은 아이디얼이다. $N$의 두 원소의 곱은 $O$이므로 $N$은 가환이다.

**2.** $G = \mathfrak{gl}_p(\mathbb{C}) \oplus \mathfrak{gl}_q(\mathbb{C})$라 하자. [[irreducible-linear-lie-algebra|기약으로 작용하는 리 대수의 근기]]의 (5)와 [[radical-of-a-lie-algebra|리 대수의 근기와 반단순 리 대수]]의 (5), (6)에 의해
$$
\operatorname{Rad} G = \{(aI_p, dI_q) : a, d \in \mathbb{C}\}
$$
이다. $N$은 가환이므로 가해 아이디얼이고, 근기의 (4)의 (i)에 의해 $\operatorname{Rad}(L/N)$은 $\operatorname{Rad} L$의 상이다. [[homomorphism-theorems-for-lie-algebras|리 대수의 준동형 정리와 동형 정리]]의 (2)의 동형사상 $L/N \to G$로 옮기면 $\varphi(\operatorname{Rad} L) = \operatorname{Rad} G$이다. $N \subseteq \operatorname{Rad} L$이므로 $\operatorname{Rad} L$은 $\varphi$에 의한 $\operatorname{Rad} G$의 원상이고, 이것이 문제의 집합이다.

**3.** $(A, B, D)$를
$$
\Bigl(A - \tfrac{\operatorname{tr} A}{p}I_p, \; D - \tfrac{\operatorname{tr} D}{q}I_q\Bigr)
$$
로 보내는 함수 $\psi : L \to \mathfrak{sl}_p(\mathbb{C}) \oplus \mathfrak{sl}_q(\mathbb{C})$를 보자. $\psi$는 전사 선형사상이다. $[A, A']$의 대각합은 $0$이고 스칼라 행렬은 모든 행렬과 교환하므로 $\psi$는 괄호를 보존한다. $\psi(A, B, D)$가 영벡터인 것은 정확히 $A$와 $D$가 스칼라 행렬일 때이므로 $\operatorname{Ker} \psi = \operatorname{Rad} L$이다. 제1 동형 정리에서 결론을 얻는다.

$L$이 가해인 것은 정확히 $\operatorname{Rad} L = L$일 때이고, 이것은 $\mathfrak{sl}_p(\mathbb{C})$와 $\mathfrak{sl}_q(\mathbb{C})$가 모두 $0$차원이라는 뜻이다. $\dim_{\mathbb{C}} \mathfrak{sl}_p(\mathbb{C}) = p^2 - 1$이므로 정확히 $p = q = 1$일 때이다. 그때 $L = \mathfrak{b}_2(\mathbb{C})$이다.
:::

:::exercise[두 사상이 그 괄호와 교환할 때]
$V$가 $\mathbb{C}$ 위의 유한차원 벡터공간이고 $V \ne \{0_V\}$이며, $A, B \in L(V, V)$의 괄호 $C = [A, B]$가 $A$, $B$와 모두 교환한다고 하자.

1. $A$, $B$, $C$의 행렬이 모두 위삼각인 $V$의 기저가 있음을 보여라.
2. $C$가 멱영사상임을 보여라. 따라서 $[A, B] = i_V$인 $A, B \in L(V, V)$는 없다.
3. $1 + 1 = 0$인 체 위에서는 1과 2가 모두 거짓일 수 있음을 $2 \times 2$ 행렬로 보여라.
:::

:::solution
**1.** $M = \operatorname{span}_{\mathbb{C}}(A, B, C)$라 하자. $[A, B] = C$이고 $[A, C] = [B, C] = o$이므로 $M$은 $L(V, V)$의 부분 리 대수이고 $[M, M] = \operatorname{span}_{\mathbb{C}}(C)$이다. $[M, M]$은 가환이므로 [[solvable-lie-algebra|가해 리 대수]]의 (4)의 (ii)에 의해 $M$은 가해이다. $T \in M$을 $T$로 보내는 $M$의 $V$ 위의 표현에 [[lie-theorem|리 정리]]의 (2)를 쓰면 원하는 기저가 있다.

**2.** $C \in [M, M]$이므로 리 정리의 (4)에 의해 $C$는 멱영사상이다. $V \ne \{0_V\}$이면 $i_V$의 거듭제곱은 모두 $i_V \ne o$이므로 $i_V$는 멱영사상이 아니다.

**3.** $1 + 1 = 0$인 체 $F$ 위에서
$$
A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, \qquad
B = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}
$$
이라 하자. $AB - BA = \operatorname{diag}(1, -1) = I_2$이고 $I_2$는 $A$, $B$와 교환하지만 멱영행렬이 아니다. 두 행렬을 함께 위삼각으로 만드는 $F^2$의 기저가 있으면 그 첫 벡터는 $A$와 $B$의 공통 고유벡터이다. $A$와 $B$는 멱영이므로 고윳값은 $0$뿐이고([[common-kernel-of-nilpotent-maps|멱영사상의 공통 핵]]의 (1)의 (i)), 고유벡터는 $A$에서는 $e_1$의 스칼라배, $B$에서는 $e_2$의 스칼라배이다. 공통 고유벡터는 없다.
:::

:::exercise[표수 2의 4차원 가해 리 대수]
$F$가 $1 + 1 = 0$인 체이고 $E_{i,j}$가 $(i, j)$ 성분만 $1$이고 나머지가 $0$인 $3 \times 3$ 행렬이라 하자.
$$
\begin{gathered}
A = E_{2,2}, \quad B = E_{1,2} + E_{2,1}, \\
P = E_{1,3}, \quad Q = E_{2,3}
\end{gathered}
$$
이라 하고 $L = \operatorname{span}_F(A, B, P, Q)$로 둔다.

1. $L$이 $\mathfrak{gl}_3(F)$의 가해 부분 리 대수임을 보여라.
2. $[L, L]$이 멱영 리 대수가 아님을 보여라.
3. [[lie-theorem|리 정리]]의 (5)에서 이 $L$에 대해 성립하는 조건은 (가), (나), (다) 가운데 어느 것인가?
:::

:::solution
**1.** $-1 = 1$이므로
$$
\begin{aligned}
[A, B] &= E_{2,1} - E_{1,2} = B, \\
[A, P] &= O, \qquad [A, Q] = Q, \\
[B, P] &= Q, \qquad [B, Q] = P, \\
[P, Q] &= O
\end{aligned}
$$
이다. 모두 $L$에 속하므로 $L$은 부분 리 대수이다. 또
$$
\begin{aligned}
L^{(1)} &= \operatorname{span}_F(B, P, Q), \\
L^{(2)} &= \operatorname{span}_F(P, Q), \\
L^{(3)} &= \{O\}
\end{aligned}
$$
이므로 $L$은 가해이다.

**2.** $K = [L, L] = \operatorname{span}_F(B, P, Q)$라 하자. $K^{[2]} = \operatorname{span}_F(P, Q)$이고, $[B, P] = Q$, $[B, Q] = P$이므로 $K^{[3]} = [K, K^{[2]}] = \operatorname{span}_F(P, Q) = K^{[2]}$이다. [[nilpotent-lie-algebra|멱영 리 대수]]의 (1)의 (ii)에 의해 $k \ge 2$이면 $K^{[k]} = K^{[2]} \ne \{O\}$이므로 $K$는 멱영이 아니다.

**3.** (가)만 성립한다. (나)는 2에 의해 성립하지 않는다. $B \in [L, L]$이고 $\operatorname{ad}(B)$는 $P$를 $Q$로, $Q$를 $P$로 보내므로 $\operatorname{ad}(B)^2P = P$이다. 따라서 $\operatorname{ad}(B)$는 멱영사상이 아니고 (다)도 성립하지 않는다. 리 정리는 $\mathbb{C}$ 위의 정리이고, (가)에서 (나)로 가는 화살표가 이 체에서는 끊어진다.
:::
