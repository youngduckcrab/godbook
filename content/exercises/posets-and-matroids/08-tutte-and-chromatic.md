---
written_by: Claude
status: reviewed
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "7.8 Computing the Tutte polynomial, p. 129 — 문제 '사이클의 터트 다항식'의 1을 특별한 경우로 갖는 균등 매트로이드의 식; 7.7.1 General evaluations, p. 122 — 문제 '일차항의 두 계수'의 2와 3의 앞부분과 같은 사실(beta invariant); 4.5.4 Computing Möbius functions, 5 (Partition lattice), p. 75 — 문제 '분할의 순서격자의 뫼비우스 함수'의 1과 관련된 사실(구간이 분할의 순서격자의 곱이다)"
  - ref: grinberg-introduction-to-graph-theory
    loc: "6.5 The chromatic polynomial, Exercise 6.9, p. 316 — 문제 '채색다항식은 같고 매트로이드는 다른 두 그래프'의 둘째 그래프는 그 연습문제의 그래프에서 g = 2 인 경우이다"
added: 2026-12-29
---

:::exercise[사이클의 터트 다항식]
$n \ge 3$이고, $G$는 꼭짓점이 $n$개이고 변이 모두 길이 $n$인 사이클 하나가 지나는 변인 그래프라 하자.

1. $M(G)$가 $U_{n-1,n}$과 동형임을 보이고, 쌍대를 써서 $\operatorname{Tu}_{M(G)}$를 구하라.
2. 1의 다항식에 $(2, 1)$을 대입하여 $M(G)$의 독립집합의 개수를 구하고, 직접 센 것과 견주어라.
3. 1에서 $\operatorname{Chr}_G = (X - 1)^n + (-1)^n (X - 1)$을 다시 얻어라.
:::

:::solution
**1.** $G$의 사이클은 주어진 것 하나뿐이므로 [[graphic-matroid|그래프 매트로이드]]의 (2)에 의해 $M(G)$의 회로는 변 $n$개 전체의 집합 하나이다. 따라서 독립집합은 크기가 $n - 1$ 이하인 집합 전체이고, 변에 번호를 붙이면 $M(G)$에서 $U_{n-1,n}$으로의 동형을 얻는다. [[dual-matroid|쌍대 매트로이드]]의 (4)에 의해 $U_{n-1,n} = U_{1,n}^{*}$이다. [[tutte-deletion-contraction|터트 다항식의 삭제와 축약]]의 (4)에 의해 $U_{1,n}$의 터트 다항식은 $X + Y + \dots + Y^{n-1}$이고, [[tutte-polynomial|터트 다항식]]의 (1)에 의해 쌍대에서는 $X$와 $Y$가 서로 바뀌므로
$$
\operatorname{Tu}_{M(G)} = Y + \sum_{i=1}^{n-1} X^i
$$
이다.

**2.** 터트 다항식의 (3)의 (ii)에 의해 독립집합의 개수는
$$
1 + \sum_{i=1}^{n-1} 2^i = 1 + (2^n - 2) = 2^n - 1
$$
이다. 직접 세면, 변의 부분집합 $2^n$개 가운데 독립이 아닌 것은 전체 하나뿐이므로 $2^n - 1$개로 같다.

**3.** $r(M(G)) = n - 1$이므로 터트 다항식의 (4)에 의해, 1의 식에서 $X$를 $1 - X$로, $Y$를 $0$으로 바꾸면
$$
\operatorname{Ch}_{M(G)} = (-1)^{n-1} \sum_{i=1}^{n-1} (1 - X)^i
$$
이다. $G$는 연결 그래프이므로 [[chromatic-polynomial|채색다항식]]의 (2)에 의해 $\operatorname{Chr}_G = X \operatorname{Ch}_{M(G)}$이다. $Z = 1 - X$로 쓰면 $X = 1 - Z$이고
$$
\begin{aligned}
(1 - Z) \sum_{i=1}^{n-1} Z^i &= Z - Z^n
\end{aligned}
$$
이므로
$$
\begin{aligned}
\operatorname{Chr}_G &= (-1)^{n-1} \bigl(Z - Z^n\bigr) \\
&= (-1)^{n-1} (1 - X) \\
&\quad + (-1)^n (1 - X)^n \\
&= (-1)^n (X - 1) + (X - 1)^n
\end{aligned}
$$
이다.
:::

:::exercise[한 꼭짓점을 함께 갖는 삼각형과 네모]
꼭짓점이 $1, \dots, 6$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{1, 3\}$, $\{3, 4\}$, $\{4, 5\}$, $\{5, 6\}$, $\{3, 6\}$인 그래프를 $G$라 하자.

1. $\operatorname{Tu}_{M(G)} = (X^2 + X + Y)(X^3 + X^2 + X + Y)$임을 보여라.
2. $G$의 생성나무, $M(G)$의 독립집합, 연결 그래프인 $G$의 생성 부분그래프의 개수를 각각 구하라.
3. $\operatorname{Chr}_G = X (X - 1)^2 (X - 2)(X^2 - 3X + 3)$임을 보여라.
:::

:::solution
**1.** 변 $\{1, 2\}$, $\{2, 3\}$, $\{1, 3\}$의 집합을 $E_1$, 나머지 네 변의 집합을 $E_2$라 하자. $E_1$의 변과 $E_2$의 변에 함께 속하는 꼭짓점은 $3$뿐이다. 사이클은 같은 꼭짓점을 되풀이해 지나지 않으므로 $E_1$의 변과 $E_2$의 변을 함께 지날 수 없다. 두 집합의 변을 오가려면 $3$을 두 번 지나야 하기 때문이다. 따라서 $G$의 사이클은 삼각형과 네모 둘뿐이고, $M(G)$의 회로는 $E_1$과 $E_2$이다.

$E_1$ 하나만을 회로로 갖는 $E_1$ 위의 매트로이드를 $M_1$, $E_2$ 하나만을 회로로 갖는 $E_2$ 위의 매트로이드를 $M_2$라 하면, 이들은 각각 삼각형과 네모의 그래프 매트로이드이고 $U_{2,3}$, $U_{3,4}$와 동형이다. [[direct-sum-of-matroids|매트로이드의 직합과 분할 매트로이드]]의 (2)에 의해 $M_1 \oplus M_2$의 회로도 $E_1$과 $E_2$이므로, [[circuits-of-a-matroid|매트로이드의 회로]]의 (1)에 의해 $M(G) = M_1 \oplus M_2$이다. $U_{2,3}$의 터트 다항식은 $X^2 + X + Y$이다. $U_{3,4} = U_{1,4}^{*}$이므로 [[tutte-deletion-contraction|터트 다항식의 삭제와 축약]]의 (4)와 [[tutte-polynomial|터트 다항식]]의 (1)에 의해 $U_{3,4}$의 터트 다항식은 $X^3 + X^2 + X + Y$이다. 터트 다항식의 (2)에 의해 직합의 터트 다항식은 둘의 곱이다.

**2.** $G$는 연결 그래프이므로 생성나무의 변의 집합은 $M(G)$의 기저이고, 변의 집합 $F$에서 $(V, F)$가 연결 그래프인 것은 정확히 $F$가 기저를 품을 때이다. 터트 다항식의 (3)에 의해
$$
\begin{aligned}
\operatorname{Tu}_{M(G)}(1, 1) &= 3 \cdot 4 = 12, \\
\operatorname{Tu}_{M(G)}(2, 1) &= 7 \cdot 15 = 105, \\
\operatorname{Tu}_{M(G)}(1, 2) &= 4 \cdot 5 = 20
\end{aligned}
$$
이고, 차례로 생성나무, 독립집합, 연결 그래프인 생성 부분그래프의 개수이다. 셋째 수는 두 사이클에서 각각 변을 많아야 하나씩 지우는 방법의 수 $(3 + 1)(4 + 1)$과 같다.

**3.** [[characteristic-polynomial-of-a-matroid|매트로이드의 특성다항식]]의 (4)에 의해 $\operatorname{Ch}_{M(G)} = \operatorname{Ch}_{M_1} \operatorname{Ch}_{M_2}$이다. 삼각형과 네모는 연결 그래프이므로 [[chromatic-polynomial|채색다항식]]의 (2)에 의해 채색다항식은 특성다항식에 $X$를 곱한 것이다. [[chromatic-polynomial-examples|채색다항식의 예]]의 (3)에 의해 삼각형의 채색다항식은 $X(X - 1)(X - 2)$이고, 그 (4)에 의해 네모의 채색다항식은
$$
\begin{aligned}
&(X - 1)^4 + (X - 1) \\
&\quad = (X - 1)\bigl((X - 1)^3 + 1\bigr) \\
&\quad = X (X - 1)(X^2 - 3X + 3)
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
\operatorname{Ch}_{M_1} &= (X - 1)(X - 2), \\
\operatorname{Ch}_{M_2} &= (X - 1)(X^2 - 3X + 3)
\end{aligned}
$$
이고, $G$도 연결 그래프이므로 $\operatorname{Chr}_G = X \operatorname{Ch}_{M_1} \operatorname{Ch}_{M_2}$가 구하는 식이다.
:::

:::exercise[두 꼭짓점의 색으로 나누어 세기]
$n$이 자연수이고, $G$는 꼭짓점이 $a$, $b$, $x_1, \dots, x_n$이고 변이 $\{a, x_j\}$, $\{b, x_j\}$($1 \le j \le n$)의 $2n$개인 그래프라 하자.

1. $\operatorname{Chr}_G = X (X - 1)^n + X (X - 1)(X - 2)^n$임을 보여라.
2. $n = 3$일 때 이 다항식을 전개하고, $X^4$의 계수와 $X$의 계수를 [[chromatic-polynomial|채색다항식]]의 (3)이 말하는 것과 견주어라.
3. $n = 2$일 때 1의 식이 길이 $4$인 사이클의 채색다항식과 같음을 확인하라.
:::

:::solution
**1.** $k$가 자연수라 하고 올바른 $k$-색칠을 $a$와 $b$의 색으로 나누어 센다. $a$와 $b$의 색이 같으면, 그 색을 고르는 방법이 $k$가지이고 $x_j$마다 그 색이 아닌 $k - 1$가지를 따로 고를 수 있으므로 $k(k - 1)^n$개이다. $a$와 $b$의 색이 다르면, 두 색을 고르는 방법이 $k(k - 1)$가지이고 $x_j$마다 두 색이 아닌 $k - 2$가지를 고를 수 있으므로 $k(k - 1)(k - 2)^n$개이다. $k = 1$이면 뒤의 경우는 없고 식의 값도 $0$이다. 따라서 오른쪽 다항식의 $k$에서의 값은 모든 자연수 $k$에서 올바른 $k$-색칠의 개수이고, 채색다항식의 (1)의 (iii)에 의해 $\operatorname{Chr}_G$와 같다.

**2.** $n = 3$이면
$$
\begin{aligned}
&X(X - 1)^3 \\
&\quad = X^4 - 3X^3 + 3X^2 - X, \\
&X(X - 1)(X - 2)^3 \\
&\quad = X^5 - 7X^4 + 18X^3 \\
&\qquad - 20X^2 + 8X
\end{aligned}
$$
이므로
$$
\begin{aligned}
\operatorname{Chr}_G &= X^5 - 6X^4 + 15X^3 \\
&\quad - 17X^2 + 7X
\end{aligned}
$$
이다. 채색다항식의 (3)에 의해 $X^{|V|-1} = X^4$의 계수는 변의 개수에 $-1$을 곱한 것이어야 하고, 변이 여섯이므로 맞다. $G$는 연결 그래프이므로 $X$의 계수는 $0$이 아니고 $(-1)^{5-1}$을 곱해 양수여야 하는데, $7$이므로 맞다.

**3.** $n = 2$이면 1의 식은
$$
\begin{aligned}
&X(X - 1)\bigl((X - 1) + (X - 2)^2\bigr) \\
&\quad = X(X - 1)(X^2 - 3X + 3)
\end{aligned}
$$
이다. 이때 $G$는 $a, x_1, b, x_2$를 차례로 이은 길이 $4$인 사이클이고, [[chromatic-polynomial-examples|채색다항식의 예]]의 (4)의 식은
$$
\begin{aligned}
&(X - 1)^4 + (X - 1) \\
&\quad = (X - 1)\bigl((X - 1)^3 + 1\bigr) \\
&\quad = X (X - 1)(X^2 - 3X + 3)
\end{aligned}
$$
으로 같다.
:::

:::exercise[모든 꼭짓점과 이은 새 꼭짓점]
$G = (V, E)$는 그래프이고 $z \notin V$라 하자. 꼭짓점의 집합이 $V \cup \{z\}$이고 변이 $E$의 변과 $\{z, v\}$($v \in V$)인 그래프를 $\widehat{G}$라 하자. $f \in \mathbb{Z}[X]$에 대하여 $f(X - 1)$은 $f$에서 $X$를 $X - 1$로 바꾼 다항식이다.

1. $\operatorname{Chr}_{\widehat{G}} = X \cdot \operatorname{Chr}_G(X - 1)$임을 보여라.
2. $\chi(\widehat{G}) = \chi(G) + 1$임을 1에서 얻어라.
3. $n \ge 3$이고 $G$가 변이 모두 길이 $n$인 사이클 하나가 지나는 변인 꼭짓점 $n$개의 그래프일 때, $\operatorname{Chr}_{\widehat{G}}$를 구하고 $\chi(\widehat{G})$를 $n$의 짝홀에 따라 구하라.
:::

:::solution
**1.** $k$가 자연수라 하자. $\widehat{G}$의 올바른 $k$-색칠은, $z$의 색을 고르고 $V$를 나머지 $k - 1$가지 색으로 올바르게 칠한 것이다. $k \ge 2$이면 [[chromatic-polynomial|채색다항식]]의 (1)의 (i)에 의해 그 개수는 $k \operatorname{Chr}_G(k - 1)$이다. $k = 1$이면 $V \ne \emptyset$이므로 $\widehat{G}$에 변이 있어 올바른 $1$-색칠이 없고, 그 (1)의 (ii)에 의해 $1 \cdot \operatorname{Chr}_G(0) = 0$이므로 역시 맞다. [[evaluation-homomorphism|대입 준동형]]의 (9)의 (iii)에 의해 $k \operatorname{Chr}_G(k - 1)$은 다항식 $X \cdot \operatorname{Chr}_G(X - 1)$의 $k$에서의 값이다. 따라서 채색다항식의 (1)의 (iii)에 의해 이 다항식이 $\operatorname{Chr}_{\widehat{G}}$이다.

**2.** 자연수 $k$에서 $\operatorname{Chr}_{\widehat{G}}(k) = k \operatorname{Chr}_G(k - 1)$이 $0$이 아닌 것은 정확히 $\operatorname{Chr}_G(k - 1) \ne 0$일 때이다. $k = 1$이면 이 값은 $0$이고, $k \ge 2$이면 채색다항식의 (4)에 의해 이것은 정확히 $k - 1 \ge \chi(G)$일 때이다. 따라서 $\operatorname{Chr}_{\widehat{G}}(k) \ne 0$인 가장 작은 자연수는 $\chi(G) + 1$이고, 같은 (4)에 의해 이것이 $\chi(\widehat{G})$이다.

**3.** [[chromatic-polynomial-examples|채색다항식의 예]]의 (4)와 1에 의해
$$
\begin{aligned}
\operatorname{Chr}_{\widehat{G}} &= X \bigl((X - 2)^n \\
&\quad + (-1)^n (X - 2)\bigr)
\end{aligned}
$$
이다. $1$에서의 값은 $(-1)^n - (-1)^n = 0$이고 $2$에서의 값은 $0$이다. $3$에서의 값은 $3(1 + (-1)^n)$이므로 $n$이 짝수이면 $6$, 홀수이면 $0$이다. $4$에서의 값은 $4(2^n + (-1)^n \cdot 2)$이고 $n \ge 3$이므로 양수이다. 따라서 $\chi(\widehat{G})$는 $n$이 짝수이면 $3$, 홀수이면 $4$이다.
:::

:::exercise[일차항의 두 계수]
$M$은 바탕 집합이 $E$인 매트로이드라 하자. $\operatorname{Tu}_M$의 상수항, $X$의 계수, $Y$의 계수를 각각 $t_0(M)$, $t_X(M)$, $t_Y(M)$으로 쓴다.

1. $E \ne \emptyset$이면 $t_0(M) = 0$임을 보여라.
2. $|E| \ge 2$이면 $t_X(M) = t_Y(M)$임을 보여라. $|E| = 1$이면 어떻게 되는가?
3. $M = M_1 \oplus M_2$이고 $M_1$, $M_2$의 바탕 집합이 모두 공집합이 아니면 $t_X(M) = 0$임을 보여라. 이것을 써서 $U_{2,4}$는 그런 직합으로 쓸 수 없음을 보여라.
:::

:::solution
[[tutte-deletion-contraction|터트 다항식의 삭제와 축약]]의 (1)을 쓴다. $e \in E$라 하자.

**1.** $|E|$에 관한 귀납법을 쓴다. $e$가 고리이거나 쌍대고리이면 $\operatorname{Tu}_M$은 어떤 다항식에 $Y$나 $X$를 곱한 것이므로 상수항이 $0$이다. $|E| = 1$이면 $E = \{e\}$이고, $\{e\}$가 종속이면 $e$는 고리, 독립이면 쌍대고리이므로 이 경우에 든다. $|E| \ge 2$이고 $e$가 고리도 쌍대고리도 아니면 $\operatorname{Tu}_M = \operatorname{Tu}_{M - \{e\}} + \operatorname{Tu}_{M/\{e\}}$이고, 두 매트로이드의 바탕 집합 $E - \{e\}$는 공집합이 아니므로 귀납 가정에 의해 두 상수항이 $0$이다.

**2.** $|E|$에 관한 귀납법을 쓴다. $|E| \ge 2$라 하자.

$e$가 고리이면 $\operatorname{Tu}_M = Y \operatorname{Tu}_{M - \{e\}}$이므로 $t_X(M) = 0$이고 $t_Y(M) = t_0(M - \{e\})$이다. $E - \{e\} \ne \emptyset$이므로 1에 의해 $t_Y(M) = 0$이다. $e$가 쌍대고리이면 $X$와 $Y$의 자리를 바꾸어 똑같이 두 계수가 모두 $0$이다.

$e$가 고리도 쌍대고리도 아니라 하자. $|E| \ge 3$이면 $M - \{e\}$와 $M/\{e\}$의 바탕 집합의 크기가 $2$ 이상이므로, 귀납 가정에 의해 각각에서 두 계수가 같고 더해도 같다. $|E| = 2$이고 $E = \{e, f\}$라 하자. $e$가 쌍대고리가 아니므로 [[loops-and-parallel-elements|매트로이드의 고리와 평행한 원소]]의 (2)에 의해 $e$를 포함하는 회로가 있고, $e$가 고리가 아니므로 그 회로는 $E$이다. 따라서 $\{f\}$는 독립이고 $f$는 $M - \{e\}$의 쌍대고리이다. 또 $M/\{e\}$에서 $\{f\}$의 랭크는 $r_M(E) - r_M(\{e\}) = 1 - 1 = 0$이므로 $f$는 $M/\{e\}$의 고리이다. 곧 $\operatorname{Tu}_M = X + Y$이고 두 계수가 모두 $1$이다.

$|E| = 1$이면 $\operatorname{Tu}_M$은 $X$이거나 $Y$이므로 두 계수는 $1$과 $0$으로 다르다.

**3.** [[tutte-polynomial|터트 다항식]]의 (2)에 의해 $\operatorname{Tu}_M = \operatorname{Tu}_{M_1} \operatorname{Tu}_{M_2}$이고, 1에 의해 두 인수의 상수항은 $0$이다. 곱의 $X$의 계수는
$$
\begin{aligned}
&t_0(M_1)\, t_X(M_2) \\
&\quad + t_X(M_1)\, t_0(M_2) = 0
\end{aligned}
$$
이다. 그런데 터트 다항식의 삭제와 축약의 (4)에 의해 $U_{2,4}$의 터트 다항식은 $X^2 + 2X + 2Y + Y^2$이고 $X$의 계수가 $2$이다. 따라서 $U_{2,4}$는 그런 직합이 아니다.
:::

:::exercise[분할의 순서격자의 뫼비우스 함수]
$n$이 자연수이고 $V = \{1, \dots, n\}$이라 하자. $\pi_0$은 $V$의 분할의 순서격자 $\Pi_n$의 최소 원소이다. $\sigma \in \Pi_n$이고 $\sigma$의 원소가 $B_1, \dots, B_m$이며 $n_i = |B_i|$라 하자. $\sigma$에 대응하는 $M(K_n)$의 플랫을 $F$라 하면, $F$는 어떤 $B_i$의 부분집합인 $K_n$의 변 전체이다.

1. 그래프 $(V, F)$의 채색다항식을 써서
   $$
   \begin{aligned}
   &\mu_{\Pi_n}(\pi_0, \sigma) \\
   &\quad = \prod_{i=1}^{m} (-1)^{n_i - 1} (n_i - 1)!
   \end{aligned}
   $$
   임을 보여라.
2. 다음을 보여라.
   $$
   \begin{aligned}
   &\sum_{\sigma \in \Pi_n} \mu_{\Pi_n}(\pi_0, \sigma)\, X^{|\sigma|} \\
   &\quad = X(X - 1) \cdots (X - n + 1)
   \end{aligned}
   $$
3. $n = 4$일 때 2의 양쪽에서 $X^2$의 계수를 따로 계산하여 같음을 확인하라.
:::

:::solution
$M = M(K_n)$이라 하자. $M$은 단순하므로 고리가 없고 $\emptyset$이 $\mathscr{L}(M)$의 최소 원소이다. [[partition-lattice|분할의 순서격자]]의 (1)에 의해 플랫 $F$에 $\mathcal{C}_{(V, F)}$를 대응시키는 함수는 $\mathscr{L}(M)$에서 $\Pi_n$으로의 순서동형사상이고, [[mobius-function-of-a-poset|부분순서집합의 뫼비우스 함수]]의 (3)에 의해 뫼비우스 함수의 값은 순서동형사상으로 바뀌지 않는다. 따라서 $\mu_{\Pi_n}(\pi_0, \sigma) = \mu_{\mathscr{L}(M)}(\emptyset, F)$이다.

**1.** [[lattice-of-flats|플랫의 순서격자]]의 (5)의 (i)에 의해 $\mathscr{L}(M|_F)$는 $\mathscr{L}(M)$의 구간 $[\emptyset, F]$이다. 부분순서집합의 뫼비우스 함수의 (3)에 의해 구간의 뫼비우스 함수의 값은 전체에서의 값과 같으므로, [[characteristic-polynomial-of-a-matroid|매트로이드의 특성다항식]]의 (2)의 (i)에 의해 $\mu_{\mathscr{L}(M)}(\emptyset, F)$는 $\operatorname{Ch}_{M|_F}$의 상수항이다. [[minors-of-linear-graphic-transversal|선형, 그래프, 횡단 매트로이드의 마이너]]의 (2)의 (i)에 의해 $M|_F = M((V, F))$이다.

$(V, F)$의 연결 성분은 $B_1, \dots, B_m$의 $m$개이므로 [[chromatic-polynomial|채색다항식]]의 (2)에 의해
$$
\operatorname{Chr}_{(V, F)} = X^m \operatorname{Ch}_{M|_F}
$$
이다. 곧 구하는 값은 $\operatorname{Chr}_{(V, F)}$의 $X^m$의 계수이다. $(V, F)$는 서로 만나지 않는 $B_i$ 위의 완전그래프들을 합친 것이고 그 각각은 $K_{n_i}$와 동형이다. 채색다항식의 (5)를 되풀이해 쓰고 [[chromatic-polynomial-examples|채색다항식의 예]]의 (3)을 쓰면
$$
\begin{aligned}
&\operatorname{Chr}_{(V, F)} \\
&\ = \prod_{i=1}^{m} X (X - 1) \cdots (X - n_i + 1)
\end{aligned}
$$
이다. 인수마다 $X$를 하나씩 꺼내면 $X^m$이 나오고, 남은 곱 $(X - 1) \cdots (X - n_i + 1)$의 상수항은 $(-1)^{n_i - 1} (n_i - 1)!$이다. 따라서 $X^m$의 계수는 이 수들의 곱이다.

**2.** 분할의 순서격자의 (1)에 의해 $\sigma$에 대응하는 플랫 $F$의 랭크는 $n - |\sigma|$이고 $r(M) = n - 1$이므로 $r(M) - r_M(F) = |\sigma| - 1$이다. 매트로이드의 특성다항식의 (2)의 (i)에 $X$를 곱하면
$$
\begin{aligned}
&X \operatorname{Ch}_M \\
&\quad = \sum_{\sigma \in \Pi_n} \mu_{\Pi_n}(\pi_0, \sigma)\, X^{|\sigma|}
\end{aligned}
$$
이다. $K_n$은 연결 그래프이므로 채색다항식의 (2)에 의해 왼쪽은 $\operatorname{Chr}_{K_n}$이고, 이것은 채색다항식의 예의 (3)에 의해 $X(X - 1) \cdots (X - n + 1)$이다.

**3.** 원소가 둘인 $\{1, 2, 3, 4\}$의 분할은, 크기가 $3$과 $1$인 집합으로 나눈 것이 $4$개이고 크기가 $2$와 $2$인 집합으로 나눈 것이 $3$개이다. 1에 의해 뫼비우스 함수의 값은 앞의 것에서 $2! \cdot 0! = 2$, 뒤의 것에서 $(-1)(-1) = 1$이므로, 왼쪽의 $X^2$의 계수는 $4 \cdot 2 + 3 \cdot 1 = 11$이다. 오른쪽은
$$
\begin{aligned}
&X(X - 1)(X - 2)(X - 3) \\
&\quad = X^4 - 6X^3 + 11X^2 - 6X
\end{aligned}
$$
이므로 $X^2$의 계수가 $11$로 같다.
:::

:::exercise[채색다항식은 같고 매트로이드는 다른 두 그래프]
꼭짓점이 $1$, $2$, $3$, $4$, $5$인 두 그래프를 생각하자. $G$의 변은
$$
\begin{gathered}
\{1, 2\}, \ \{1, 3\}, \ \{1, 4\}, \\
\{2, 3\}, \ \{2, 4\}, \ \{1, 5\}
\end{gathered}
$$
이고, $G'$의 변은
$$
\begin{gathered}
\{1, 2\}, \ \{1, 3\}, \ \{2, 3\}, \\
\{1, 4\}, \ \{1, 5\}, \ \{4, 5\}
\end{gathered}
$$
이다.

1. 두 그래프의 채색다항식이 모두 $X(X - 1)^2 (X - 2)^2$임을 보여라.
2. $M(G)$와 $M(G')$의 특성다항식은 같지만 두 매트로이드는 동형이 아님을 보여라.
3. 채색다항식이 같은 두 그래프에서, 그래프 매트로이드의 터트 다항식도 언제나 같은가?
:::

:::solution
**1.** $k$가 자연수라 하고 [[chromatic-polynomial|채색다항식]]의 (1)을 쓴다. $G$에서 꼭짓점 $5$와 변 $\{1, 5\}$를 지운 그래프는 [[chromatic-polynomial-examples|채색다항식의 예]]의 (5)의 $K_4 - \{3, 4\}$이고, 올바른 $k$-색칠은 $k(k - 1)(k - 2)^2$개이다. 그 각각에서 $5$의 색은 $1$의 색이 아닌 $k - 1$가지이므로 $G$의 올바른 $k$-색칠은 $k(k - 1)^2(k - 2)^2$개이다. $G'$에서는 $1$의 색이 $k$가지이고, $2$와 $3$의 색을 차례로 고르는 방법이 $(k - 1)(k - 2)$가지, $4$와 $5$의 색을 차례로 고르는 방법도 $(k - 1)(k - 2)$가지이므로 역시 $k(k - 1)^2(k - 2)^2$개이다. 모든 자연수 $k$에서 성립하므로 채색다항식의 (1)의 (iii)에 의해 두 채색다항식은 모두 $X(X - 1)^2(X - 2)^2$이다.

**2.** 두 그래프는 연결 그래프이므로 채색다항식의 (2)에 의해 특성다항식에 $X$를 곱한 것이 채색다항식이다. 따라서 두 특성다항식은 모두 $(X - 1)^2 (X - 2)^2$이다.

두 매트로이드의 기저, 곧 생성나무의 개수를 센다. $G$에서 $\{1, 5\}$는 $5$를 지나는 하나뿐인 변이므로 모든 생성나무에 속하고, 나머지 변은 $K_4 - \{3, 4\}$의 생성나무를 이룬다. 채색다항식의 예의 (7)에 의해 $G$의 생성나무는 $8$개이다. $G'$은 꼭짓점 $1$만 함께 갖는 두 삼각형이고, 사이클은 이 두 삼각형뿐이다. 생성나무는 크기가 $4$이고 두 삼각형 가운데 어느 것도 품지 않는 변의 집합이므로, 두 삼각형에서 변을 하나씩 지운 것이고 $3 \cdot 3 = 9$개이다. 동형인 매트로이드는 기저의 개수가 같으므로 $M(G)$와 $M(G')$은 동형이 아니다.

**3.** 아니다. [[tutte-polynomial|터트 다항식]]의 (3)의 (i)에 의해 $(1, 1)$에서의 값이 기저의 개수이므로, 2의 두 그래프에서 터트 다항식의 이 값은 $8$과 $9$로 다르다. 채색다항식은 터트 다항식에서 $Y$에 $0$을 넣은 것만 기억하고, 생성나무의 개수는 거기에서 읽을 수 없다.
:::
