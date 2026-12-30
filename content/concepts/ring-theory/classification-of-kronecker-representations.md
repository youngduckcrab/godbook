---
title: 크로네커 퀴버의 표현의 분류
title_en: Classification of Representations of the Kronecker Quiver
aliases: [크로네커의 정리, 선형사상의 쌍의 분류, 크로네커 퀴버의 직기약 표현의 분류, Kronecker's theorem on pairs of linear maps, classification of Kronecker modules]
kind: theorem
field: ring-theory
msc: ["16G20"]
level: undergrad
summary: 크로네커 퀴버의 유한차원 직기약 표현을 아무 체 위에서나 모두 찾는다. 두 공간의 차원이 다르면 차원 차이가 1이고 차원벡터마다 하나뿐이다. 두 차원이 같으면 두 사상 가운데 하나가 동형사상이고, 분류는 선형변환 하나의 분류로 바뀐다. 따라서 모든 표현은 이런 것들의 직합으로 하나뿐인 방법으로 나뉜다.
requires: [field, quiver, representation-of-a-quiver, representations-of-the-kronecker-quiver, indecomposable-module, krull-schmidt-theorem, cancellation-for-direct-sums, indecomposable-modules-over-a-polynomial-ring, algebraically-closed-field, jordan-block-over-a-ring, fitting-lemma-for-modules, module-of-a-linear-map, reflections-on-dimension-vectors, reflection-functors-and-indecomposables, reflection-functors-preserve-hom, first-extension-space-of-representations, subrepresentation-and-quotient-representation, direct-sum-of-quiver-representations, basis-extension-over-a-field, rank-nullity-over-a-field]
proof: full
sources:
  - ref: krause-quivers-reflection-functors
    loc: "Theorem 9.3.1, p.31; Lemma 9.3.2, Lemma 9.3.3, Proposition 9.3.4, pp.32–33"
    checked: original
    note: "출처는 대수적으로 닫힌 체에서 (3)의 목록을 보인다. 두 차원이 다른 경우는 Theorem 5.3.1 로 돌리고, 두 차원이 같은 경우는 $R_{1,\\lambda}$와 동형인 부분표현을 찾아 차원에 대한 귀납법을 쓴다. 이 항목은 아무 체에서나 성립하도록 다르게 증명한다. 두 차원이 같은 경우에 $B$가 단사이고 $A$가 그 안에서 멱영이 되는 부분표현을 되풀이로 만들고, 그 몫에서는 $A$가 동형사상이라는 것과 확대가 갈라진다는 것을 보인다. 예시 '실수체에서 두 사상이 함께 갖는 고유벡터가 없는 직기약 표현'은 Lemma 9.3.3 의 부분표현 $R_{1,\\lambda}$가 실수체에서는 없을 수 있다는 것을 보인다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Problem 5.39, p.96–97"
    checked: original
    note: "출처는 두 꼭짓점 사이를 도는 퀴버의 분류를 (a)–(c)로 나누어 묻고, (d)에서 그것을 크로네커 퀴버로 넓히라고 한다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체에서의 전수 검산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $Q$는 [[quiver|크로네커 퀴버]]이다. $F$는 유한체여도 되고 대수적으로 닫혀 있지 않아도 된다. 표현과 차원벡터는 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것이고, $(U, W; A, B)$, $\mathsf{L}_k$, $\mathsf{L}_k^{*}$, $\mathsf{R}(T)$, $\mathsf{R}^{\infty}(T)$, $\mathsf{R}_{p,m}$, $\mathsf{R}_{\infty,m}$은 [[representations-of-the-kronecker-quiver|크로네커 퀴버의 표현]]의 것이다. 직기약 표현은 [[indecomposable-module|직기약가군과 직기약 표현]]의 것, 직합 중복도 $\operatorname{mult}_X(V)$는 [[krull-schmidt-theorem|크룰–슈미트 정리]]의 (4)의 것, 멱영은 [[fitting-lemma-for-modules|가군의 피팅 보조정리]]의 것이다. $V = (U, W; A, B)$는 $Q$의 유한차원 표현이다.

다음이 성립한다.

1. (직기약 표현의 차원벡터) $V$가 직기약 표현이고 $\underline{\dim}\,V = (m, n)$이라 하자.
   - (i) $m < n$이면 $n = m + 1$이고 $V \cong \mathsf{L}_m$이다.
   - (ii) $m > n$이면 $m = n + 1$이고 $V \cong \mathsf{L}_n^{*}$이다.
   - (iii) $m = n$이면 $m \ge 1$이고, 다음 둘 가운데 정확히 하나가 성립한다. $A$가 동형사상이고 $V \cong \mathsf{R}(A^{-1} \circ B)$이거나, $A$가 동형사상이 아니고 $B$가 동형사상이며 $V \cong \mathsf{R}_{\infty,m}$이다.
2. (분류) $Q$의 모든 유한차원 직기약 표현은 다음 가운데 정확히 하나와 동형이다.
   - $\mathsf{L}_k$($k \ge 0$)
   - $\mathsf{L}_k^{*}$($k \ge 0$)
   - $\mathsf{R}_{p,m}$($p \in F[X]$는 모닉 기약 다항식, $m \ge 1$)
   - $\mathsf{R}_{\infty,m}$($m \ge 1$)
3. (대수적으로 닫힌 체) $F$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이면, (2)의 목록에서 $\mathsf{R}_{p,m}$을 $\mathsf{R}(T_{J_m(\lambda)})$($\lambda \in F$, $m \ge 1$)로 바꾸어도 된다. $J_m(\lambda)$는 [[jordan-block-over-a-ring|조르당 블록]]이다.
4. (모든 표현) $V$는 (2)의 목록에 있는 표현의 유한 직합과 동형이고, 목록의 표현 $X$마다 직합에 나오는 $X$의 개수는 $\operatorname{mult}_X(V)$이다. $V \cong V'$인 것은 정확히 (2)의 목록에 있는 모든 $X$에서 $\operatorname{mult}_X(V) = \operatorname{mult}_X(V')$일 때이다.
5. (차원이 같고 $\mathsf{L}_k^{*}$가 없는 표현) $\dim_F U = \dim_F W$이고 모든 $k \ge 0$에서 $\operatorname{mult}_{\mathsf{L}_k^{*}}(V) = 0$이라 하자. 그러면 유한차원 벡터공간 $N_0$, $M_0$과 멱영인 $N \in L(N_0, N_0)$, 그리고 $M \in L(M_0, M_0)$이 있어 $V \cong \mathsf{R}^{\infty}(N) \oplus \mathsf{R}(M)$이다.
:::

:::english
$F$ is a field and $Q$ is the Kronecker quiver. $F$ may be finite and need not be algebraically closed. Representations and dimension vectors are those of the item on representations of a quiver, and $(U, W; A, B)$, $\mathsf{L}_k$, $\mathsf{L}_k^{*}$, $\mathsf{R}(T)$, $\mathsf{R}^{\infty}(T)$, $\mathsf{R}_{p,m}$, $\mathsf{R}_{\infty,m}$ are those of the item on representations of the Kronecker quiver. Indecomposable representations are those of the item on indecomposable modules and representations, the multiplicity $\operatorname{mult}_X(V)$ is that of (4) of the Krull–Schmidt theorem, and nilpotent is meant as in the Fitting lemma for modules. $V = (U, W; A, B)$ is a finite-dimensional representation of $Q$.

The following hold.

1. (Dimension vectors of indecomposables) Let $V$ be indecomposable and $\underline{\dim}\,V = (m, n)$.
   - (i) If $m < n$, then $n = m + 1$ and $V \cong \mathsf{L}_m$.
   - (ii) If $m > n$, then $m = n + 1$ and $V \cong \mathsf{L}_n^{*}$.
   - (iii) If $m = n$, then $m \ge 1$ and exactly one of the following holds: $A$ is an isomorphism and $V \cong \mathsf{R}(A^{-1} \circ B)$; or $A$ is not an isomorphism, $B$ is an isomorphism and $V \cong \mathsf{R}_{\infty,m}$.
2. (Classification) Every finite-dimensional indecomposable representation of $Q$ is isomorphic to exactly one of the following.
   - $\mathsf{L}_k$ ($k \ge 0$)
   - $\mathsf{L}_k^{*}$ ($k \ge 0$)
   - $\mathsf{R}_{p,m}$ ($p \in F[X]$ monic irreducible, $m \ge 1$)
   - $\mathsf{R}_{\infty,m}$ ($m \ge 1$)
3. (Algebraically closed fields) If $F$ is algebraically closed, the $\mathsf{R}_{p,m}$ in the list of (2) may be replaced by $\mathsf{R}(T_{J_m(\lambda)})$ ($\lambda \in F$, $m \ge 1$), where $J_m(\lambda)$ is the Jordan block.
4. (All representations) $V$ is isomorphic to a finite direct sum of representations in the list of (2), and for each $X$ in the list the number of copies of $X$ in the sum is $\operatorname{mult}_X(V)$. We have $V \cong V'$ exactly when $\operatorname{mult}_X(V) = \operatorname{mult}_X(V')$ for every $X$ in the list of (2).
5. (Equal dimensions and no $\mathsf{L}_k^{*}$) Suppose that $\dim_F U = \dim_F W$ and $\operatorname{mult}_{\mathsf{L}_k^{*}}(V) = 0$ for every $k \ge 0$. Then there are finite-dimensional vector spaces $N_0$, $M_0$, a nilpotent $N \in L(N_0, N_0)$ and an $M \in L(M_0, M_0)$ with $V \cong \mathsf{R}^{\infty}(N) \oplus \mathsf{R}(M)$.
:::

## 직관

두 차원이 다르면 앞의 [[representations-of-the-kronecker-quiver|차원벡터의 계산]]이 곧바로 답을 줍니다. 반사를 되풀이하면 언젠가 음수가 나오고, 그 직전의 표현은 단순표현입니다. 티츠 형식의 값은 반사에서 바뀌지 않으므로 처음부터 $(n - m)^2 = 1$이었어야 합니다. 그래서 차원 차이는 $1$이고, 되짚으면 표현이 하나로 정해집니다.

두 차원이 같으면 차원벡터가 제자리에 머물러 이 방법은 멈춥니다. 대신 두 사상을 직접 봅니다. $A$가 동형사상이면 끝입니다. $A$가 동형사상이 아니라면 $A$의 핵에서 시작해 봅니다. $A$가 죽이는 벡터를 $B$로 보내고, 그 자리로 $A$가 보내는 벡터를 모으고, 다시 $B$로 보냅니다.
$$
U_{k+1} = A^{-1}(BU_k)
$$
이렇게 자라는 부분공간이 멈추는 곳 $U_\infty$에서는 $B$가 동형사상이고 $A$는 멱영인 사상처럼 움직입니다. 바깥, 곧 몫에서는 $A$의 핵이 모두 흡수되었으므로 $A$가 동형사상입니다. 이렇게 "$A$가 나쁜 부분"과 "$A$가 좋은 부분"이 갈라집니다. 앞의 것은 $\mathsf{R}^{\infty}(N)$, 뒤의 것은 $\mathsf{R}(M)$이고, 한 선형변환을 멱영인 부분과 가역인 부분으로 나누는 피팅 분해의 두 사상판입니다.

이 논법에서는 고윳값을 찾지 않습니다. 그래서 대수적으로 닫힌 체라는 가정이 필요 없고, 마지막에 남는 $\mathsf{R}(M)$을 더 나눌 때에만 체에 따라 답이 달라집니다.

## 증명

:::idea
(5)를 먼저 보인다. $\mathsf{L}_k^{*}$가 없으면 $V$의 모든 부분표현 $X$에서 $\dim_F X_1 \le \dim_F X_2$이고, 이 부등식이 $B$를 $U_\infty$에서 단사로 만든다. 남은 확대가 갈라지는 것은 유한 번에 끝나는 합으로 방정식을 푸는 일이다.
:::

:::hint
$W'$이 두 차원이 같은 직기약 표현이면 $\operatorname{Hom}_Q(\mathsf{L}_k^{*}, W') = \{0\}$이다. 소스의 열을 따라 $k + 1$번 반사하면 두 표현은 각각 무엇이 되는가?
:::

:::hint
$f_1 - N \circ f_1 \circ M = h$에서 $N$이 멱영이면, $f_1$ 자리에 $h + N \circ f_1 \circ M$을 거듭 넣어 보아라.
:::

:::proof
[[representations-of-the-kronecker-quiver|크로네커 퀴버의 표현]]의 (1)–(5)를 이 증명에서 "표현 항목의 (1)–(5)"로 부른다.

**(1)의 (i)과 (ii)의 증명.** $x = (m, n)$, $e = n - m$이라 하자. $m < n$이면 $e > 0$이므로 표현 항목의 (4)의 (iii)에 의해 싱크의 열 $2, 1, 2, \dots$를 따라 반사할 때 $x^{[t]} \ge 0$이 아닌 $t$가 있다. 가장 작은 것을 $t$라 하자. [[reflection-functors-and-indecomposables|반사 함자와 직기약 표현]]의 (3)의 (ii)에 의해 $x^{[t-1]}$은 $e_1$이거나 $e_2$이다. [[reflections-on-dimension-vectors|차원벡터의 반사]]의 (2)의 (ii)에 의해 반사는 $q_Q$의 값을 바꾸지 않으므로, 표현 항목의 (4)의 (i)에서 $e^2 = q_Q(x) = q_Q(x^{[t-1]}) = 1$이다. 따라서 $e = 1$이고 $n = m + 1$이다. $\mathsf{L}_m$은 차원벡터가 $(m, m+1)$인 직기약 표현이므로 반사 함자와 직기약 표현의 (3)의 (iii)에 의해 $V \cong \mathsf{L}_m$이다.

$m > n$이면 $e < 0$이므로 소스의 열 $1, 2, 1, \dots$와 표현 항목의 (4)의 (iv)를 쓴다. 음수가 처음 나오기 직전의 벡터가 $e_1$이거나 $e_2$이므로 다시 $e^2 = 1$이고 $e = -1$이다. $\mathsf{L}_n^{*}$는 차원벡터가 $(n+1, n)$인 직기약 표현이므로 반사 함자와 직기약 표현의 (3)의 (iii)에 의해 $V \cong \mathsf{L}_n^{*}$이다.

**(5)의 증명.** *첫째 단계: 사상이 없다.* $Y$가 두 차원이 같은 직기약 표현이고 $k \ge 0$이라 하자. $\underline{\dim}\,Y = y$이면 표현 항목의 (4)의 (i)에 의해 $s_1(y) = s_2(y) = y$이므로 소스의 열 $1, 2, 1, \dots$의 처음 $k + 1$개를 따라 반사한 $y^{[t]}$는 모두 $y \ge 0$이다. 그러므로 반사 함자와 직기약 표현의 (3)의 (i)에 의해 $Y^{[k+1]} \ne 0$이다. [[reflection-functors-preserve-hom|반사 함자와 사상의 공간]]의 (4)의 (ii)에 의해 $\operatorname{Hom}_Q(\mathsf{L}_k^{*}, Y)$는 $(\mathsf{L}_k^{*})^{[k+1]}$에서 $Y^{[k+1]}$로의 사상의 공간과 동형이다. 표현 항목의 (5)에 의해 $(\mathsf{L}_k^{*})^{[k+1]} = 0$이므로 $\operatorname{Hom}_Q(\mathsf{L}_k^{*}, Y) = \{0\}$이다.

*둘째 단계: 부분표현의 차원.* $V$를 (5)의 가정을 만족하는 표현이라 하자. [[indecomposable-module|직기약가군과 직기약 표현]]의 (3)의 (ii)에 의해 $V$는 직기약 표현인 부분표현들의 내부 직합이다. 가정과 이미 보인 (1)의 (ii)에 의해 이 가운데 꼭짓점 $1$에서의 차원이 꼭짓점 $2$에서의 차원보다 큰 것은 없다. 두 차원의 합이 각각 $\dim_F U = \dim_F W$로 같으므로 모든 조각에서 두 차원이 같다. 따라서 첫째 단계와 [[direct-sum-of-quiver-representations|퀴버의 표현의 직합]]의 (1)의 (ii)에 의해 모든 $k \ge 0$에서 $\operatorname{Hom}_Q(\mathsf{L}_k^{*}, V) = \{0\}$이다. 이제 $X$가 $V$의 [[subrepresentation-and-quotient-representation|부분표현]]이라 하자. $X$를 직기약 표현인 부분표현들의 내부 직합으로 쓸 때, $1$에서의 차원이 $2$에서의 차원보다 큰 조각이 있다면 그것은 (1)의 (ii)에 의해 어떤 $\mathsf{L}_k^{*}$와 동형이고, 포함 사상과 합성하면 $\mathsf{L}_k^{*}$에서 $V$로의 영이 아닌 사상이 생긴다. 이것은 없으므로
$$
\dim_F X_1 \le \dim_F X_2 \qquad (X \subseteq V)
$$
이다.

*셋째 단계: 멈추는 부분공간.* $U_0 = \{0\}$으로 두고 $k \ge 0$에서 $U_{k+1} = A^{-1}(BU_k) = \{u \in U : Au \in B(U_k)\}$로 두자. $U_0 \subseteq U_1$이고, $U_{k-1} \subseteq U_k$이면 $BU_{k-1} \subseteq BU_k$이므로 $U_k \subseteq U_{k+1}$이다. $U$의 차원이 유한하므로 $U_r = U_{r+1}$인 $r \ge 0$이 있다([[basis-extension-over-a-field|체 위의 기저의 확장]]의 (5)). $U_\infty = U_r$이라 하자. 그러면 $A^{-1}(BU_\infty) = U_\infty$이고, 특히 $AU_\infty \subseteq BU_\infty$이다. 따라서 $X_1 = U_\infty$, $X_2 = BU_\infty$는 $V$의 부분표현 $X$를 정한다. 둘째 단계에 의해 $\dim_F U_\infty \le \dim_F BU_\infty$이므로, $B$를 제한한 전사인 선형사상 $B_\infty : U_\infty \to BU_\infty$는 동형사상이다([[rank-nullity-over-a-field|체 위의 계수와 차원 정리]]의 (4)의 (ii)). $A$를 제한한 것을 $A_\infty : U_\infty \to BU_\infty$라 하고 $N = B_\infty^{-1} \circ A_\infty$라 하자. 표현 항목의 (2)의 (iv)에 의해 $X \cong \mathsf{R}^{\infty}(N)$이다. $0 \le k < r$이고 $u \in U_{k+1}$이면 $Au \in BU_k$이므로 $Nu \in U_k$이다. 따라서 $N^r$은 $U_r = U_\infty$를 $U_0 = \{0\}$으로 보내고, $N$은 멱영이다.

*넷째 단계: 몫.* $V/X$에서 $a$의 사상은 $u + U_\infty$를 $Au + BU_\infty$로 보내는 $\bar{A} : U/U_\infty \to W/BU_\infty$이다. $Au \in BU_\infty$이면 $u \in A^{-1}(BU_\infty) = U_\infty$이므로 $\bar{A}$는 단사이다. $\dim_F U = \dim_F W$이고 $\dim_F U_\infty = \dim_F BU_\infty$이므로 두 몫공간의 차원은 같고, 따라서 $\bar{A}$는 동형사상이다. 표현 항목의 (2)의 (iv)에 의해 $M_0 = U/U_\infty$와 어떤 $M \in L(M_0, M_0)$에 대하여 $V/X \cong \mathsf{R}(M)$이다. $N_0 = U_\infty$로 둔다.

*다섯째 단계: 갈라진다.* $\operatorname{Ext}^1_Q(\mathsf{R}(M), \mathsf{R}^{\infty}(N)) = \{0\}$임을 보인다. [[first-extension-space-of-representations|퀴버의 표현의 확대와 Ext¹]]의 정의에 의해, $g_a, g_b \in L(M_0, N_0)$이 주어질 때마다
$$
\begin{aligned}
N \circ f_1 - f_2 &= g_a, \\
f_1 - f_2 \circ M &= g_b
\end{aligned}
$$
인 $f_1, f_2 \in L(M_0, N_0)$을 찾으면 된다. $h = g_b - g_a \circ M$이라 하고
$$
\begin{aligned}
f_1 &= \sum_{k=0}^{r} N^k \circ h \circ M^k, \\
f_2 &= N \circ f_1 - g_a
\end{aligned}
$$
로 두자. 첫째 식은 $f_2$의 정의이다. $N^{r+1}$은 영사상이므로
$$
\begin{aligned}
N \circ f_1 \circ M &= \sum_{k=1}^{r+1} N^k \circ h \circ M^k \\
&= f_1 - h
\end{aligned}
$$
이고
$$
\begin{aligned}
f_1 - f_2 \circ M &= f_1 - N \circ f_1 \circ M \\
&\quad + g_a \circ M \\
&= h + g_a \circ M = g_b
\end{aligned}
$$
이다. 이제 같은 항목의 (2)의 (ii)에 의해 $\operatorname{Ext}^1_Q(V/X, X) = \{0\}$이고, (5)에 의해 확대 $0 \to X \to V \to V/X \to 0$은 갈라진다. [[direct-sum-of-quiver-representations|퀴버의 표현의 직합]]의 (6)의 (iii)에 의해 $V \cong X \oplus V/X \cong \mathsf{R}^{\infty}(N) \oplus \mathsf{R}(M)$이다.

**(1)의 (iii)의 증명.** $V$가 직기약 표현이고 $m = n$이라 하자. $V \ne 0$이므로 $m \ge 1$이다. $V$에서 $\mathsf{L}_k^{*}$의 중복도가 $0$이 아니면 $V \cong \mathsf{L}_k^{*}$인데, 이것은 $m = n$과 어긋난다. 그러므로 (5)에 의해 $V \cong \mathsf{R}^{\infty}(N) \oplus \mathsf{R}(M)$이고 $N$은 멱영이다. 직기약가군과 직기약 표현의 (2)의 (ii)에 의해 둘 가운데 하나는 영표현이다.

$\mathsf{R}^{\infty}(N) = 0$이면 $V \cong \mathsf{R}(M)$이므로 표현 항목의 (2)의 (iv)에 의해 $A$는 동형사상이고 $V \cong \mathsf{R}(A^{-1} \circ B)$이다. $\mathsf{R}(M) = 0$이면 $V \cong \mathsf{R}^{\infty}(N)$이므로 $B$는 동형사상이다. 표현 항목의 (2)의 (iii)에 의해 고리 퀴버의 표현 $(N_0, N)$은 직기약 표현이고, $N$은 멱영이며 $\dim_F N_0 = m$이므로 [[indecomposable-modules-over-a-polynomial-ring|다항식환 위의 직기약가군]]의 (6)에 의해 $(N_0, N) \cong (F^m, T_{J_m(0)})$이다. [[module-of-a-linear-map|선형사상이 정하는 가군]]의 (5)와 표현 항목의 (2)의 (ii)에 의해 $V \cong \mathsf{R}_{\infty,m}$이다. $g : V \to \mathsf{R}_{\infty,m}$이 동형사상이면 화살표 $a$에서 $A = g_2^{-1} \circ T_{J_m(0)} \circ g_1$이고, $J_m(0)$의 첫째 열은 $0$이므로 $A$는 단사가 아니다. 그러므로 이때 $A$는 동형사상이 아니고, 두 경우는 함께 일어나지 않는다.

**(2)의 증명.** 목록의 표현이 직기약 표현이고 어느 둘도 동형이 아닌 것은 표현 항목의 (3)이다. $V$가 직기약 표현이면 (1)에 의해 $\mathsf{L}_m$, $\mathsf{L}_n^{*}$, $\mathsf{R}_{\infty,m}$ 가운데 하나와 동형이거나, 어떤 선형변환 $T$에 대한 $\mathsf{R}(T)$와 동형이다.

마지막 경우에 $T \in L(U', U')$이라 하자. $\mathsf{R}(T)$가 직기약 표현이므로 표현 항목의 (2)의 (iii)에 의해 고리 퀴버의 표현 $(U', T)$가 직기약 표현이다. 다항식환 위의 직기약가군의 (1)의 (i)에 의해 $U'_T \cong F[X]/p^mF[X]$인 모닉 기약 다항식 $p$와 $m \ge 1$이 있다. 선형사상이 정하는 가군의 (3)의 (ii)에 의해 오른쪽은 $\mu_X$가 정하는 가군이므로, 표현 항목의 (2)의 (ii)에 의해 $\mathsf{R}(T) \cong \mathsf{R}_{p,m}$이다.

**(3)의 증명.** [[algebraically-closed-field|대수적으로 닫힌 체]]의 (1)에 의해 모닉 기약 다항식은 정확히 $X - \lambda$($\lambda \in F$)이다. 다항식환 위의 직기약가군의 (4)의 (i)에 의해 $(F^m, T_{J_m(\lambda)})$가 정하는 가군은 $F[X]/(X - \lambda)^mF[X]$와 동형이므로, 표현 항목의 (2)의 (ii)에 의해 $\mathsf{R}_{X - \lambda,\, m} \cong \mathsf{R}(T_{J_m(\lambda)})$이다.

**(4)의 증명.** 직기약가군과 직기약 표현의 (3)의 (ii)에 의해 $V$는 직기약 표현인 부분표현의 내부 직합이고, (2)에 의해 각 조각은 목록의 표현 하나와 동형이다. $X$와 동형인 조각의 개수가 $\operatorname{mult}_X(V)$이다. 유한차원인 모든 직기약 표현은 목록의 하나와 동형이므로, 뒤의 말은 [[cancellation-for-direct-sums|직합의 소거]]의 (5)의 (i)이다.
:::

## 예시와 반례

:::example[원소가 2개인 체에서 세기]
$F = \mathbb{Z}_2$라 합시다. 차원벡터가 $(r, r)$인 직기약 표현은 $m \deg p = r$인 $\mathsf{R}_{p,m}$들과 $\mathsf{R}_{\infty,r}$입니다. 차수 $d$인 모닉 기약 다항식은 $d = 1$이면 $X$, $X + 1$의 두 개, $d = 2$이면 $X^2 + X + 1$ 하나, $d = 3$이면 $X^3 + X + 1$, $X^3 + X^2 + 1$의 두 개입니다.

| $r$ | $\mathsf{R}_{p,m}$의 개수 | 직기약 표현의 개수 |
|---|---|---|
| $1$ | $2$ | $3$ |
| $2$ | $2 + 1$ | $4$ |
| $3$ | $2 + 2$ | $5$ |

개수는 서로 동형이 아닌 것만 셉니다. $r = 2$에서는 $(p, m) = (X, 2), (X + 1, 2), (X^2 + X + 1, 1)$이고, $r = 3$에서는 $(X, 3)$, $(X + 1, 3)$과 차수 $3$인 두 다항식의 $m = 1$입니다.
:::

:::example[실수체에서 두 사상이 함께 갖는 고유벡터가 없는 직기약 표현]
$F = \mathbb{R}$이고 $U = W = \mathbb{R}^2$이며 $A$는 항등함수, $B$는 행렬 $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$이 정하는 사상이라 합시다. $B$의 특성다항식은 기약인 $X^2 + 1$이고 이 표현은 $\mathsf{R}_{X^2+1,\,1}$과 동형입니다. 차원벡터가 $(2, 2)$인 직기약 표현이지만 차원벡터가 $(1, 1)$인 부분표현이 없습니다. 그런 부분표현은 $B$의 고유벡터를 주기 때문입니다. $\mathbb{C}$에서는 $X^2 + 1 = (X - i)(X + i)$이므로 같은 행렬이 정하는 표현이 $\mathsf{R}(T_{J_1(i)}) \oplus \mathsf{R}(T_{J_1(-i)})$로 나뉩니다.
:::

:::counterexample[직기약이 아니면 어느 사상도 동형사상이 아닐 수 있다]
$F = \mathbb{Z}_2$이고 $U = W = F^3$이며 $A$, $B$가 대각성분이 각각 $1, 1, 0$과 $0, 1, 1$인 대각행렬이 정하는 사상이라 합시다. $A + B$의 대각성분은 $1, 0, 1$입니다. 영이 아닌 결합 $A$, $B$, $A + B$ 가운데 동형사상이 하나도 없습니다. 이 표현은 $\mathsf{R}_{X,1} \oplus \mathsf{R}_{X-1,\,1} \oplus \mathsf{R}_{\infty,1}$과 동형이고, 모든 $\mathsf{L}_k^{*}$의 중복도가 $0$입니다. (1)의 (iii)에서 한 사상이 동형사상이라는 것은 $V$가 직기약 표현이라는 데서 나옵니다.
:::

:::counterexample[(5)에서 뺄 수 없는 가정]
$V = \mathsf{S}_1 \oplus \mathsf{S}_2$이면 두 차원은 모두 $1$이지만 $A$와 $B$가 모두 영사상입니다. $\mathsf{S}_1 \cong \mathsf{L}_0^{*}$이 들어 있어 (5)의 가정을 만족하지 않고, 실제로 $\mathsf{R}^{\infty}(N) \oplus \mathsf{R}(M)$ 꼴도 아닙니다. 그 꼴에서는 두 사상의 상의 합이 $W$ 전체이기 때문입니다.
:::

## 확인 질문

:::check[차원벡터가 $(3, 5)$인 직기약 표현이 있을까요?]
없습니다. (1)에 의해 두 차원이 다르면 차이는 $1$입니다. 차원벡터가 $(3, 5)$인 표현은 언제나 나뉘고, 예를 들어 $\mathsf{L}_1 \oplus \mathsf{L}_2$가 그런 표현입니다.
:::

:::check[두 차원이 같은 직기약 표현에서 $B$가 동형사상이면 언제나 $\mathsf{R}_{\infty,m}$일까요?]
아닙니다. $A$도 동형사상일 수 있습니다. $\mathsf{R}_{p,m}$에서 $B$는 $X$를 곱하는 사상이고, $p \ne X$이면 $X$는 $p$로 나누어떨어지지 않아 $B$도 동형사상입니다. $B$가 동형사상이 아닌 것은 $p = X$일 때뿐입니다. (1)의 (iii)에서 둘째 경우는 $A$가 동형사상이 아닐 때입니다.
:::
