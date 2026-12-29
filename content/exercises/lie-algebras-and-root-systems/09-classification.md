---
written_by: Claude
status: reviewed
added: 2026-12-29
---

:::exercise[계수가 4 이고 차원이 24 인 반단순 리 대수]
1. 계수가 $4$이고 차원이 $24$인 $\mathbb{C}$ 위의 유한차원 반단순 리 대수를 동형을 빼고 모두 구하라. 고전적인 행렬 리 대수나 $\mathfrak{g}(\mathrm{X})$의 직합으로 나타내라.
2. 이 가운데 단순인 것은 몇 개인가?
:::

:::solution
**1.** $L$이 단순 아이디얼 $I_1, \dots, I_r$의 직합이면 $L$의 차원은 $I_k$의 차원의 합이다. $\mathfrak{t}$가 $L$의 극대 토랄 부분대수이면 $\mathfrak{t}$는 $\mathfrak{t} \cap I_k$의 내부 직합이고 $\mathfrak{t} \cap I_k$는 $I_k$의 극대 토랄 부분대수이므로([[simplicity-and-irreducible-root-systems|근 벡터로 근계 읽기와 단순성의 판정]]의 (3)의 (i)), [[regular-elements-of-a-semisimple-lie-algebra|반단순 리 대수의 정칙 원소]]의 (4)에 의해 $L$의 계수도 $I_k$의 계수의 합이다. [[classification-of-simple-lie-algebras|단순 복소 리 대수의 분류]]의 (1)의 표에서 계수가 $4$ 이하인 것을 모으면 다음과 같다.

| 계수 | 형과 차원 |
|---|---|
| $1$ | $\mathrm{A}_1$: $3$ |
| $2$ | $\mathrm{A}_2$: $8$, $\mathrm{B}_2$: $10$, $\mathrm{G}_2$: $14$ |
| $3$ | $\mathrm{A}_3$: $15$, $\mathrm{B}_3$: $21$, $\mathrm{C}_3$: $21$ |
| $4$ | $\mathrm{A}_4$: $24$, $\mathrm{B}_4$: $36$, $\mathrm{C}_4$: $36$, $\mathrm{D}_4$: $28$, $\mathrm{F}_4$: $52$ |

계수의 합이 $4$가 되는 방법마다 차원의 합이 $24$인 것을 찾는다.

- $4$: $\mathrm{A}_4$ 하나이다.
- $3 + 1$: 계수가 $3$인 쪽의 차원이 $21$이어야 하므로 $\mathrm{B}_3$과 $\mathrm{C}_3$이다.
- $2 + 2$: $8, 10, 14$ 가운데 둘(같아도 된다)의 합이 $24$인 것은 $10 + 14$뿐이다.
- $2 + 1 + 1$: 계수가 $2$인 쪽의 차원이 $18$이어야 하므로 없다.
- $1 + 1 + 1 + 1$: 차원이 $12$이므로 아니다.

따라서 다음 넷이다.
$$
\begin{gathered}
\mathfrak{sl}_5(\mathbb{C}), \quad \mathfrak{so}_7(\mathbb{C}) \oplus \mathfrak{sl}_2(\mathbb{C}), \\
\mathfrak{sp}_6(\mathbb{C}) \oplus \mathfrak{sl}_2(\mathbb{C}), \\
\mathfrak{so}_5(\mathbb{C}) \oplus \mathfrak{g}(\mathrm{G}_2)
\end{gathered}
$$
형의 열이 순서를 빼고도 서로 다르므로 넷은 둘씩 동형이 아니다(단순 복소 리 대수의 분류의 (4)).

**2.** 단순인 것은 형의 열의 길이가 $1$인 $\mathfrak{sl}_5(\mathbb{C})$ 하나이다.
:::

:::exercise[직합에서 양쪽의 같은 조각 지우기]
리 대수는 모두 $\mathbb{C}$ 위의 유한차원 반단순 리 대수이고, $\cong$은 리 대수로서 동형이라는 뜻이다.

1. $L \oplus M \cong L' \oplus M$이면 $L \cong L'$임을 보여라.
2. $L \oplus L \cong M \oplus M$이면 $L \cong M$임을 보여라.
3. $\mathfrak{so}_4(\mathbb{C}) \oplus \mathfrak{sl}_4(\mathbb{C}) \cong L \oplus \mathfrak{so}_6(\mathbb{C}) \oplus \mathfrak{sl}_2(\mathbb{C})$인 $L$을 구하라.
:::

:::solution
반단순 리 대수 $L$과 표의 형 $\mathrm{X}$에 대하여, 형이 $\mathrm{X}$인 $L$의 단순 아이디얼의 개수를 $\mu_{\mathrm{X}}(L)$로 쓰자. [[classification-of-simple-lie-algebras|단순 복소 리 대수의 분류]]의 (4)에 의해 $L \cong L'$인 것은 정확히 모든 $\mathrm{X}$에서 $\mu_{\mathrm{X}}(L) = \mu_{\mathrm{X}}(L')$일 때이다. $\{0\}$에서는 모든 값이 $0$이다.

$L \oplus M$은 $L$과 동형인 아이디얼과 $M$과 동형인 아이디얼의 직합이고([[direct-sum-of-lie-algebras|리 대수의 직합]]의 (2)), 두 아이디얼을 각각 단순 아이디얼의 직합으로 나누면 그 조각은 $L \oplus M$의 단순 아이디얼이며(같은 항목의 (4)의 (iii)) $L \oplus M$은 이들의 직합이다. [[decomposition-into-simple-ideals|단순 아이디얼로의 분해]]의 (3)의 (i)에 의해 $L \oplus M$의 단순 아이디얼은 이들뿐이므로
$$
\mu_{\mathrm{X}}(L \oplus M) = \mu_{\mathrm{X}}(L) + \mu_{\mathrm{X}}(M)
$$
이다.

**1.** 모든 $\mathrm{X}$에서 $\mu_{\mathrm{X}}(L) + \mu_{\mathrm{X}}(M) = \mu_{\mathrm{X}}(L') + \mu_{\mathrm{X}}(M)$이므로 $\mu_{\mathrm{X}}(L) = \mu_{\mathrm{X}}(L')$이다.

**2.** 모든 $\mathrm{X}$에서 $2\mu_{\mathrm{X}}(L) = 2\mu_{\mathrm{X}}(M)$이므로 $\mu_{\mathrm{X}}(L) = \mu_{\mathrm{X}}(M)$이다.

**3.** 단순 복소 리 대수의 분류의 (3)에 의해 왼쪽의 형의 열은 $\mathrm{A}_1, \mathrm{A}_1, \mathrm{A}_3$이고, 오른쪽에서 $\mathfrak{so}_6(\mathbb{C})$는 $\mathrm{A}_3$형, $\mathfrak{sl}_2(\mathbb{C})$는 $\mathrm{A}_1$형이다. 따라서 $L$의 형의 열은 $\mathrm{A}_1$ 하나이고 $L \cong \mathfrak{sl}_2(\mathbb{C})$이다.
:::

:::exercise[슈발레 대합이 그대로 두는 원소]
$L$이 $\mathbb{C}$ 위의 유한차원 반단순 리 대수, $\mathfrak{t}$가 그 극대 토랄 부분대수, $\Phi$가 $\mathfrak{t}$에 관한 근계이고, $\omega$가 어떤 밑의 단순근 벡터 생성원에 관한 $L$의 슈발레 대합이라 하자. $L^\omega = \{x \in L : \omega(x) = x\}$로 둔다.

1. $L^\omega$는 $L$의 부분 리 대수이고 차원은 $|\Phi^+|$임을 보여라.
2. $n \ge 2$이고 $L = \mathfrak{sl}_n(\mathbb{C})$, $e_i = E_{i,i+1}$, $f_i = E_{i+1,i}$라 하자. $S = \operatorname{diag}(1, -1, 1, -1, \dots)$이면 $L^\omega = \mathfrak{o}(S)$이고, 이것이 $\mathfrak{so}_n(\mathbb{C})$와 동형임을 보여라.
3. $L^\omega$는 언제 반단순인가? $L = \mathfrak{sl}_n(\mathbb{C})$일 때 답하라.
:::

:::solution
**1.** $\omega$가 리 대수 준동형이므로 $x, y \in L^\omega$이면 $\omega([x, y]) = [x, y]$이다. $L^\omega$는 부분공간이기도 하므로 부분 리 대수이다.

$x \in L$을 $x = h + \sum_{\alpha \in \Phi} x_\alpha$($h \in \mathfrak{t}$, $x_\alpha \in L_\alpha$)로 쓰자. [[isomorphism-theorem-for-semisimple-lie-algebras|반단순 리 대수의 동형 정리]]의 (3)에 의해 $\omega(h) = -h$이고 $\omega(x_\alpha) \in L_{-\alpha}$이다. 근 공간 분해에서 성분을 견주면 $\omega(x) = x$인 것은 정확히 $h = 0_L$이고 모든 $\alpha \in \Phi$에서 $x_{-\alpha} = \omega(x_\alpha)$일 때이다. $\omega \circ \omega = i_L$이므로 이 등식은 $\alpha \in \Phi^+$에서만 요구해도 된다. 따라서 $x \in L^\omega$는 마음대로 고른 $x_\alpha$($\alpha \in \Phi^+$)로 하나로 정해지고, 근 공간이 모두 $1$차원이므로 $\dim_{\mathbb{C}} L^\omega = |\Phi^+|$이다.

**2.** $\omega'(A) = -SA^TS$로 두자. $S^2 = I_n$이므로
$$
\begin{aligned}
&[\omega'(A), \omega'(B)] \\
&= S(A^TB^T - B^TA^T)S \\
&= -S[A, B]^TS \\
&= \omega'([A, B])
\end{aligned}
$$
이고, $\omega'$은 선형이며 $\omega' \circ \omega' = i_L$이므로 리 대수의 동형사상이다. $S$의 이웃한 대각성분의 곱은 $-1$이므로 $\omega'(E_{i,i+1}) = E_{i+1,i}$이고 $\omega'(E_{i+1,i}) = E_{i,i+1}$이다. 슈발레 대합은 하나뿐이므로 $\omega = \omega'$이다.

$A \in \mathfrak{sl}_n(\mathbb{C})$가 $A = -SA^TS$를 만족하는 것은, 왼쪽에 $S$를 곱하면 $A^TS + SA = O$, 곧 $A \in \mathfrak{o}(S)$와 같다. $S$가 가역이므로 $\mathfrak{o}(S) \subseteq \mathfrak{sl}_n(\mathbb{C})$이고([[lie-algebra-of-a-bilinear-form|쌍선형 형식의 리 대수]]의 (3)), 따라서 $L^\omega = \mathfrak{o}(S)$이다.

$P = \operatorname{diag}(1, \mathrm{i}, 1, \mathrm{i}, \dots)$는 가역이고 $P^TI_nP = P^2 = S$이다. 같은 항목의 (2)에 의해 $\mathfrak{o}(S)$는 $\mathfrak{o}(I_n)$과 동형이고, $\mathfrak{o}(I_n)$은 $\mathfrak{so}_n(\mathbb{C})$와 동형이다. 차원 $\frac{n(n-1)}{2}$은 1의 $|\Phi^+|$와 같다.

**3.** $n \ge 3$이면 쌍선형 형식의 리 대수의 (4)에 의해 $\mathfrak{so}_n(\mathbb{C})$는 반단순이고, $L^\omega$도 그렇다. $n = 2$이면 $L^\omega \cong \mathfrak{so}_2(\mathbb{C})$는 $1$차원 가환 리 대수이므로 반단순이 아니다(같은 항목의 (6)). 반단순 리 대수의 자기동형이 그대로 두는 원소 전체는 반단순이 아닐 수 있다.
:::

:::exercise[전치로 만든 자기동형은 멱영원에서 나오는가]
$n \ge 2$이고 $L = \mathfrak{sl}_n(\mathbb{C})$라 하자. $\tau(A) = -A^T$로 정한 $\tau : L \to L$은 $L$의 자기동형이다.

1. 모든 $g \in \mathcal{E}(L)$에 대하여, 모든 $A \in L$에서 $g(A) = PAP^{-1}$인 가역행렬 $P$가 있음을 보여라.
2. $n \ge 3$이면 $\tau \notin \mathcal{E}(L)$임을 보여라.
3. $n = 2$이면 $\tau \in \mathcal{E}(L)$임을 보여라.
:::

:::solution
$\tau$가 자기동형이라는 것은 $[-A^T, -B^T] = -[A, B]^T$에서 나온다.

**1.** $N \in L$이 ad-멱영이라 하자. $L$은 반단순이고 $A$를 $T_A$로 보내는 표현은 단사이므로, [[jordan-decomposition-in-representations|표현에서의 조르당 분해]]의 (3)의 (i)에 의해 $T_N$은 멱영사상이고 $N$은 멱영행렬이다. [[automorphisms-from-nilpotent-elements|멱영원에서 나온 자기동형]]의 (4)에 의해 $\exp(\operatorname{ad}(N))(A) = e^NAe^{-N}$이다. $\mathcal{E}(L)$의 원소는 이런 자기동형과 그 역함수 몇 개의 합성이고, $\exp(\operatorname{ad}(N))^{-1} = \exp(\operatorname{ad}(-N))$도 같은 꼴이다. $A$를 $PAP^{-1}$로 보내는 꼴의 사상을 합성하면 $P$는 가역행렬의 곱이 되므로 다시 같은 꼴이다. 빈 합성에서는 $P = I_n$이다.

**2.** $A = \operatorname{diag}(1, \dots, 1, 1 - n) \in L$을 보자. $\tau \in \mathcal{E}(L)$이면 1에 의해 $-A^T = -A$는 $A$와 닮은 행렬이고, 닮은 두 행렬의 고윳값은 같다([[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (7)). 그런데 $A$의 고윳값은 $1$과 $1 - n$이고 $-A$의 고윳값은 $-1$과 $n - 1$이다. $n \ge 3$이면 $n - 1 \ge 2$이므로 $1$은 $-A$의 고윳값이 아니다. 이것은 모순이다.

**3.** $J = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$라 하자. $A = \begin{pmatrix} p & q \\ r & -p \end{pmatrix}$이면
$$
\begin{aligned}
JAJ^{-1} &= \begin{pmatrix} r & -p \\ -p & -q \end{pmatrix}\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} \\
&= \begin{pmatrix} -p & -r \\ -q & p \end{pmatrix} = -A^T
\end{aligned}
$$
이다. 또 $X = E_{1,2}$, $Y = E_{2,1}$은 $X^2 = Y^2 = O$인 $L$의 원소이고
$$
\begin{aligned}
&e^Xe^{-Y}e^X \\
&= \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ -1 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} \\
&= J
\end{aligned}
$$
이다. 따라서 $\tau$는 $\exp(\operatorname{ad}(X))$, $\exp(\operatorname{ad}(-Y))$, $\exp(\operatorname{ad}(X))$의 합성이고 $\mathcal{E}(L)$에 속한다.
:::

:::exercise[대각행렬과 만나지 않는 극대 토랄 부분대수]
$n \ge 2$이고 $L = \mathfrak{sl}_n(\mathbb{C})$라 하자.

1. $A \in L$이 정칙 원소인 것은 정확히 $A$가 서로 다른 고윳값 $n$개를 가질 때임을 보여라.
2. $x$를 $xe_k = e_{k+1}$($1 \le k \le n - 1$), $xe_n = e_1$인 $n \times n$ 행렬이라 하자. $x$가 $L$의 정칙 원소임을 보여라.
3. $C_L(x) = \operatorname{span}_{\mathbb{C}}(x, x^2, \dots, x^{n-1})$임을 보여라.
4. $C_L(x)$는 $L$의 극대 토랄 부분대수이고, $C_L(x)$에 드는 대각행렬은 $O$뿐임을 보여라.
:::

:::solution
$\mathfrak{t}$를 $L$의 대각행렬 전체라 하자. [[root-system-of-sl-n|slₙ(ℂ)의 근계]]의 (2)에 의해 근은 $\varepsilon_i - \varepsilon_j$($i \ne j$)이다.

**1.** 먼저 $A = PDP^{-1}$이고 $D = \operatorname{diag}(a_1, \dots, a_n)$, $P$가 가역이라 하자. $\operatorname{tr} D = \operatorname{tr} A = 0$이므로 $D \in \mathfrak{t}$이고, $B$를 $PBP^{-1}$로 보내는 함수는 $L$의 자기동형이므로 $A$가 정칙인 것은 정확히 $D$가 정칙일 때이다([[regular-elements-of-a-semisimple-lie-algebra|반단순 리 대수의 정칙 원소]]의 (1)). 같은 항목의 (4)에 의해 이것은 정확히 $i \ne j$이면 $a_i \ne a_j$일 때이다. $A$의 고윳값은 $D$의 고윳값 $a_1, \dots, a_n$과 같다.

$A$가 정칙이면 $A$는 ad-대각화 가능이고(같은 항목의 (5)), [[jordan-decomposition-in-representations|표현에서의 조르당 분해]]의 (3)의 (i)에 의해 $T_A$가 대각화 가능이므로 위와 같은 $P$, $D$가 있다. 따라서 고윳값 $n$개가 서로 다르다. 거꾸로 서로 다른 고윳값이 $n$개 있으면 $A$는 대각화 가능이므로([[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (6)) 다시 위와 같은 $P$, $D$가 있고, $a_1, \dots, a_n$이 서로 다르므로 $A$는 정칙이다.

**2.** $x$의 대각성분은 모두 $0$이므로 $x \in L$이다. $\zeta^n = 1$인 $\zeta \in \mathbb{C}$에 대하여
$$
v_\zeta = \sum_{k=1}^{n} \zeta^{-k}e_k
$$
로 두면 $xv_\zeta = \sum_{k=1}^{n-1} \zeta^{-k}e_{k+1} + \zeta^{-n}e_1$이고, $\zeta^{-n} = 1 = \zeta \cdot \zeta^{-1}$이므로 이것은 $\zeta v_\zeta$이다. $v_\zeta \ne 0$이므로 $\zeta$는 $x$의 고윳값이다. $\zeta^n = 1$인 복소수는 정확히 $n$개이므로([[roots-of-unity|1 의 n제곱근]]의 (1)) $x$는 서로 다른 고윳값 $n$개를 갖고, 1에 의해 정칙이다.

**3.** $1 \le j \le n - 1$이면 $x^j$는 $e_k$를 $e_{k+j}$($k + j > n$이면 $e_{k+j-n}$)로 보낸다. $k + j$도 $k + j - n$도 $k$가 아니므로 $x^j$의 대각성분은 모두 $0$이고 $x^j \in L$이다. $x^j$는 $x$와 교환하므로 $x^j \in C_L(x)$이다. 또 $x^je_1 = e_{1+j}$이므로 $x, x^2, \dots, x^{n-1}$은 일차독립이다. $x$가 정칙이므로 정칙 원소의 (5)와 (4)에 의해 $C_L(x)$는 극대 토랄 부분대수이고 그 차원은 $\dim_{\mathbb{C}} \mathfrak{t} = n - 1$이다. 따라서 $x, \dots, x^{n-1}$은 $C_L(x)$의 기저이다.

**4.** 앞의 것은 3에서 보였다. 3에 의해 $C_L(x)$의 모든 원소의 대각성분은 $0$이므로, 그 가운데 대각행렬은 $O$뿐이다. 그래도 [[conjugacy-of-maximal-toral-subalgebras|극대 토랄 부분대수의 켤레]]의 (1)에 의해 $\mathcal{E}(L)$의 원소로 $C_L(x)$를 $\mathfrak{t}$로 보낼 수 있다.
:::

:::exercise[극대 토랄 부분대수를 보존하는 자기동형]
$L \ne \{0_L\}$이 $\mathbb{C}$ 위의 유한차원 반단순 리 대수, $\mathfrak{t}$가 그 극대 토랄 부분대수, $\Phi$가 $\mathfrak{t}$에 관한 $L$의 근계, $E = \operatorname{span}_{\mathbb{R}} \Phi$, $\ell = \dim_{\mathbb{C}} \mathfrak{t}$라 하자. $\varphi(\mathfrak{t}) = \mathfrak{t}$인 $\varphi \in \operatorname{Aut}(L)$ 전체를 $N$이라 하고, $\Phi$에서 $\Phi$로의 근계의 동형사상 전체를 $\operatorname{Aut}(\Phi)$라 하자. 둘은 합성에 관하여 군이다. $\varphi \in N$과 $\lambda \in E$에 대하여 $\hat{\varphi}(\lambda)$를 $h \in \mathfrak{t}$에서의 값이 $\lambda(\varphi^{-1}(h))$인 범함수라 하자.

1. $\varphi$를 $\hat{\varphi}$로 보내는 함수는 $N$에서 $\operatorname{Aut}(\Phi)$로의 전사 준동형임을 보여라.
2. 그 핵 $K$는 $0$이 아닌 복소수의 길이 $\ell$인 열 전체가 항마다의 곱셈으로 이루는 군과 동형임을 보여라.
3. $L = \mathfrak{sl}_2(\mathbb{C})$이고 $\mathfrak{t}$가 대각행렬 전체일 때 $K$의 원소와 $K$에 들지 않는 $N$의 원소 하나를 행렬로 나타내라.
:::

:::solution
**1.** $\varphi \in N$이면 [[root-system-of-a-semisimple-lie-algebra|반단순 리 대수의 근계]]의 (6)을 $L' = L$, $\mathfrak{t}' = \mathfrak{t}$로 써서 $\hat{\varphi} \in \operatorname{Aut}(\Phi)$를 얻는다. $\varphi, \psi \in N$이면
$$
\begin{aligned}
\lambda\bigl((\varphi \circ \psi)^{-1}(h)\bigr) &= \lambda\bigl(\psi^{-1}(\varphi^{-1}(h))\bigr) \\
&= \hat{\psi}(\lambda)(\varphi^{-1}(h)) \\
&= \hat{\varphi}(\hat{\psi}(\lambda))(h)
\end{aligned}
$$
이므로 준동형이다. $\chi \in \operatorname{Aut}(\Phi)$이면 [[isomorphism-theorem-for-semisimple-lie-algebras|반단순 리 대수의 동형 정리]]의 (2)에 의해 $\varphi(\mathfrak{t}) = \mathfrak{t}$이고 모든 $\alpha \in \Phi$에서 $\varphi(L_\alpha) = L_{\chi(\alpha)}$인 $\varphi \in \operatorname{Aut}(L)$이 있다. 한편 [[root-space-decomposition|반단순 리 대수의 근 공간 분해]]의 (7)에 의해 $\varphi(L_\alpha) = L_{\hat{\varphi}(\alpha)}$이다. 근 공간이 같으면 근도 같으므로 $\hat{\varphi}$와 $\chi$는 $\Phi$에서 같고, $\Phi$가 $E$를 생성하므로 $\hat{\varphi} = \chi$이다.

**2.** 밑 $\{\alpha_1, \dots, \alpha_\ell\}$과 단순근 벡터 생성원 $e_i$, $f_i$를 잡고 $h_i = h_{\alpha_i}$라 하자. $\varphi \in K$이면 모든 $\alpha \in \Phi$에서 $\varphi(L_\alpha) = L_\alpha$이다. 근 공간이 $1$차원이므로 $\varphi(e_i) = c_ie_i$인 $c_i \ne 0$이 있다. $\hat{\varphi}$가 항등사상이면 모든 근 $\alpha$와 $h \in \mathfrak{t}$에서 $\alpha(\varphi^{-1}(h)) = \alpha(h)$이므로 $\varphi^{-1}(h) = h$이고(반단순 리 대수의 근 공간 분해의 (4)), 특히 $\varphi(h_i) = h_i$이다. $[c_ie_i, \varphi(f_i)] = h_i$에서 $\varphi(f_i) = c_i^{-1}f_i$이다.

$\varphi$를 $(c_1, \dots, c_\ell)$로 보내는 함수는 준동형이다. $e_i$와 $f_i$가 $L$을 생성하므로 모든 $c_i = 1$이면 $\varphi = i_L$이다. 곧 단사이다. 전사임을 보이자. $0$이 아닌 $c_1, \dots, c_\ell$이 주어지면 $c_ie_i$, $c_i^{-1}f_i$도 같은 단순근들에 관한 단순근 벡터 생성원이다([[simple-root-vector-generators|단순근 벡터로 된 생성원]]의 (4)). 반단순 리 대수의 동형 정리의 (1)에 의해 $\varphi(e_i) = c_ie_i$, $\varphi(f_i) = c_i^{-1}f_i$인 자기동형 $\varphi$가 있고, $\varphi(h_i) = h_i$이다. $h_1, \dots, h_\ell$은 $\mathfrak{t}$의 기저이므로 $\varphi$는 $\mathfrak{t}$의 모든 원소를 그대로 두고, 따라서 $\varphi \in K$이다.

**3.** $K$의 원소는 $c \ne 0$에 대하여 $E_{1,2}$를 $cE_{1,2}$로, $E_{2,1}$을 $c^{-1}E_{2,1}$로 보내고 대각행렬을 그대로 두는 사상이다. $P = \operatorname{diag}(c, 1)$로 $A$를 $PAP^{-1}$로 보내는 것과 같다. $A$를 $-A^T$로 보내는 자기동형은 $\mathfrak{t}$를 $\mathfrak{t}$로 보내지만 $h \in \mathfrak{t}$를 $-h$로 보내므로 $N$에 들고 $K$에는 들지 않는다.
:::

:::exercise[G₂형 리 대수 안의 sl₃]
$L = \mathfrak{g}(\mathrm{G}_2)$라 하고 $\mathfrak{t}$를 $L$의 극대 토랄 부분대수, $\Phi$를 $\mathfrak{t}$에 관한 근계, $\{\alpha, \beta\}$를 그 밑, $\alpha$를 긴 근이라 하자. 긴 근 전체의 집합은 $\Psi = \{\pm\alpha,\ \pm(\alpha + 3\beta),\ \pm(2\alpha + 3\beta)\}$이다. $\mathfrak{t}$와 $L_\gamma$($\gamma \in \Psi$) 전체의 합을 $M$이라 하자.

1. $M$이 $L$의 $8$차원 부분 리 대수임을 보여라.
2. $M$의 가환 아이디얼은 $\{0_L\}$뿐임을 보여라.
3. $M \cong \mathfrak{sl}_3(\mathbb{C})$임을 보여라.
4. 짧은 근의 근 공간 전체의 합 $V$는, 모든 $x \in M$에 대하여 $\operatorname{ad}(x)$-불변인 $3$차원 부분공간 두 개의 내부 직합임을 보여라.
:::

:::solution
[[weyl-group-acts-simply-transitively|바일 군의 길이와 단순 추이성]]의 (5)에 의해 양근은 $\alpha$, $\beta$, $\alpha + \beta$, $\alpha + 2\beta$, $\alpha + 3\beta$, $2\alpha + 3\beta$이다. 근을 $k\alpha + l\beta$로 쓰면 $\Psi$의 근은 $l$이 $3$의 배수인 근이고, 나머지 여섯 근, 곧 짧은 근 $\pm\beta$, $\pm(\alpha + \beta)$, $\pm(\alpha + 2\beta)$는 $l$이 $3$의 배수가 아니다.

**1.** $\gamma, \delta \in \Psi$이고 $\gamma + \delta \in \Phi$이면 $\gamma + \delta$의 $\beta$의 계수도 $3$의 배수이므로 $\gamma + \delta \in \Psi$이다. [[root-space-decomposition|반단순 리 대수의 근 공간 분해]]의 (2)에 의해 $M$은 괄호에 닫혀 있다. 근 공간이 $1$차원이므로 $\dim_{\mathbb{C}} M = 2 + 6 = 8$이다.

**2.** $A$가 $M$의 가환 아이디얼이라 하자. $h \in \mathfrak{t}$이면 $[h, A] \subseteq A$이므로, [[toral-subalgebra|토랄 부분대수와 극대 토랄 부분대수]]의 (5)의 (i)에 의해 $A$는 $A \cap \mathfrak{t}$와 $A \cap L_\gamma$($\gamma \in \Psi$)의 내부 직합이다.

$A \cap L_\gamma \ne \{0_L\}$인 $\gamma \in \Psi$가 있다고 하자. 그러면 $L_\gamma \subseteq A$이고, $L_{-\gamma} \subseteq M$이므로 $h_\gamma \in [L_\gamma, L_{-\gamma}] \subseteq A$이다. $x \in L_\gamma$, $x \ne 0_L$이면 $[h_\gamma, x] = 2x \ne 0_L$인데 $h_\gamma, x \in A$이므로 $A$가 가환이라는 데 어긋난다.

따라서 $A \subseteq \mathfrak{t}$이다. $h \in A$, $\gamma \in \Psi$, $x \in L_\gamma$이면 $\gamma(h)x = [h, x] \in A \cap L_\gamma = \{0_L\}$이므로 $\gamma(h) = 0$이다. 특히 $\alpha(h) = 0$이고 $(\alpha + 3\beta)(h) = 0$이므로 $\beta(h) = 0$이다. 모든 근의 $h$에서의 값이 $0$이므로 $h = 0_L$이다(반단순 리 대수의 근 공간 분해의 (4)).

**3.** 2와 [[radical-of-a-lie-algebra|리 대수의 근기와 반단순 리 대수]]의 (3)에 의해 $M$은 반단순이다. $\mathfrak{t}$는 가환이고 $M$은 $\mathfrak{t}$와 $\Psi$의 근 벡터로 생성되므로, [[simplicity-and-irreducible-root-systems|근 벡터로 근계 읽기와 단순성의 판정]]의 (2)에 의해 $\mathfrak{t}$는 $M$의 극대 토랄 부분대수이고 $\mathfrak{t}$에 관한 $M$의 근의 집합은 $\Psi$이다. 이 근계는 계수가 $2$이고 근이 $6$개이다. 계수가 $2$인 근계의 근은 $4$, $6$, $8$, $12$개이고 $6$개인 것은 $\mathrm{A}_2$형뿐이므로(바일 군의 길이와 단순 추이성의 (5)) $M$의 근계는 $\mathfrak{sl}_3(\mathbb{C})$의 근계와 동형이다. [[conjugacy-of-maximal-toral-subalgebras|극대 토랄 부분대수의 켤레]]의 (3)에 의해 $M \cong \mathfrak{sl}_3(\mathbb{C})$이다.

**4.** 짧은 근을 $\beta$의 계수 $l$을 $3$으로 나눈 나머지로 나누자.
$$
\begin{aligned}
\Phi_1 &= \{\beta,\ \alpha + \beta,\ -(\alpha + 2\beta)\}, \\
\Phi_2 &= \{-\beta,\ -(\alpha + \beta),\ \alpha + 2\beta\}
\end{aligned}
$$
$\Phi_1$에서는 나머지가 $1$이고 $\Phi_2$에서는 $2$이다. $V_j$를 $\Phi_j$의 근 공간의 합이라 하면 $\dim_{\mathbb{C}} V_j = 3$이고 $V$는 $V_1$, $V_2$의 내부 직합이다. $\delta \in \Phi_j$라 하자. $h \in \mathfrak{t}$이면 $[h, L_\delta] \subseteq L_\delta$이다. $\gamma \in \Psi$이면 $\gamma + \delta$의 $\beta$의 계수를 $3$으로 나눈 나머지는 $\delta$의 것과 같아 $0$이 아니다. 그러므로 $\gamma + \delta \ne 0$이고, $\gamma + \delta$는 근이 아니거나 $\Phi_j$의 원소이다. 앞의 경우 $[L_\gamma, L_\delta] = \{0_L\}$, 뒤의 경우 $[L_\gamma, L_\delta] \subseteq V_j$이다. 따라서 모든 $x \in M$에서 $V_j$는 $\operatorname{ad}(x)$-불변이다.
:::
