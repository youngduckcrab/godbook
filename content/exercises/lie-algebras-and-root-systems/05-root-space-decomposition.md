---
written_by: Claude
status: reviewed
added: 2026-12-29
---

:::exercise[sl₂의 극대 토랄 부분대수 모두]
$x \in \mathfrak{sl}_2(\mathbb{C})$, $x \ne O$라 하자.

1. $\operatorname{span}_{\mathbb{C}}(x)$가 $\mathfrak{sl}_2(\mathbb{C})$의 극대 토랄 부분대수인 것은 정확히 $\det x \ne 0$일 때임을 보여라.
2. $\mathfrak{sl}_2(\mathbb{C})$의 극대 토랄 부분대수는 모두 1의 꼴임을 보여라.
3. $\det x \ne 0$이고 $c^2 = -\det x$인 $c \in \mathbb{C}$를 잡자. $\mathfrak{t} = \operatorname{span}_{\mathbb{C}}(x)$에 관한 두 근의 $x$에서의 값과 두 근 $\alpha$의 $h_\alpha$를 $c$와 $x$로 나타내라. $x = \begin{pmatrix} 1 & 4 \\ 2 & -1 \end{pmatrix}$이면 $h_\alpha$는 무엇인가?
:::

:::solution
$\operatorname{tr} x = 0$이므로 $x = \begin{pmatrix} p & q \\ r & -p \end{pmatrix}$이고, 곱해 보면 $x^2 = (p^2 + qr)I_2 = -(\det x)I_2$이다. $L = \mathfrak{sl}_2(\mathbb{C})$로 쓴다.

**1.** *$\det x = 0$일 때.* $x^2 = O$이므로 [[common-kernel-of-nilpotent-maps|멱영사상의 공통 핵]]의 (2)에 의해 $\operatorname{ad}(x)$는 멱영사상이다. $x \ne O$이고 $L$의 중심은 $\{O\}$이므로 $\operatorname{ad}(x) \ne o$이다. $0$이 아닌 멱영사상은 대각화 가능이 아니므로([[commuting-diagonalizable-maps-over-c|교환하는 대각화 가능 사상]]의 (5)의 (i)) $\operatorname{span}_{\mathbb{C}}(x)$는 토랄 부분대수가 아니다.

*$\det x \ne 0$일 때.* $c^2 = -\det x$인 $c \ne 0$을 잡으면 $(x - cI_2)(x + cI_2) = O$이다. $x$는 $\pm cI_2$가 아니므로(대각합이 $0$이다) 두 인수는 모두 $O$가 아니고, 따라서 $c$와 $-c$는 모두 $x$의 고윳값이다. $c \ne -c$이므로 $x = g(cH)g^{-1}$인 가역행렬 $g$가 있다([[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (6)과 (5)).

$y$를 $gyg^{-1}$로 보내는 함수 $\varphi : L \to L$은 리 대수의 동형사상이고 $\operatorname{span}_{\mathbb{C}}(H)$를 $\operatorname{span}_{\mathbb{C}}(x)$로 보낸다. $\operatorname{ad}(H)$는 기저 $H, X, Y$를 차례로 $0, 2, -2$배 하므로 $\operatorname{span}_{\mathbb{C}}(H)$는 토랄 부분대수이고, 그 중심화 부분 리 대수는 자기 자신이다. [[centralizer-of-a-maximal-toral-subalgebra|극대 토랄 부분대수의 중심화]]의 (3)에 의해 $\operatorname{span}_{\mathbb{C}}(H)$는 극대이고, [[toral-subalgebra|토랄 부분대수와 극대 토랄 부분대수]]의 (7)에 의해 $\operatorname{span}_{\mathbb{C}}(x)$도 극대이다.

**2.** $\mathfrak{t}$가 극대 토랄 부분대수라 하자. $L \ne \{O\}$이므로 $\mathfrak{t} \ne \{O\}$이다(토랄 부분대수의 (6)). $\mathfrak{t}$의 $O$ 아닌 원소 $x$를 잡으면 $\operatorname{span}_{\mathbb{C}}(x)$는 토랄 부분대수이므로 1의 앞부분에 의해 $\det x \ne 0$이고, 뒷부분에 의해 극대이다. $\operatorname{span}_{\mathbb{C}}(x) \subseteq \mathfrak{t}$이므로 둘은 같다.

**3.** 1의 $\varphi$에 의해 $\operatorname{ad}(x)$의 고윳값은 $\operatorname{ad}(cH)$의 고윳값 $0, 2c, -2c$와 같다. 따라서 두 근 $\alpha$, $-\alpha$는 $\alpha(x) = 2c$로 정해진다. $h_\alpha$는 $1$차원 공간 $\mathfrak{t}$의 원소이고 $\alpha(h_\alpha) = 2$이므로([[sl2-triple-of-a-root|근마다 있는 sl₂-삼중]]의 (2)의 (i))
$$
h_\alpha = \frac{1}{c}x, \qquad h_{-\alpha} = -\frac{1}{c}x
$$
이다. 주어진 $x$에서는 $\det x = -1 - 8 = -9$이므로 $c = 3$으로 잡을 수 있고, $\alpha(x) = 6$인 근의 $h_\alpha$는 $\frac{1}{3}x$, 다른 근의 것은 $-\frac{1}{3}x$이다.
:::

:::exercise[근의 집합만으로 구하는 킬링 형식]
$L$이 $\mathbb{C}$ 위의 유한차원 반단순 리 대수이고 $\mathfrak{t}$가 $L$의 극대 토랄 부분대수라 하자. $\alpha, \beta \in \mathfrak{t}^\vee$가 일차독립이고, $\mathfrak{t}$에 관한 $L$의 근의 집합이
$$
\begin{aligned}
\Phi = \{&\pm\alpha, \ \pm\beta, \ \pm(\alpha + \beta), \\
&\pm(2\alpha + \beta), \ \pm(3\alpha + \beta), \\
&\pm(3\alpha + 2\beta)\}
\end{aligned}
$$
라고 하자. 이런 $L$이 실제로 있는지는 여기서 묻지 않는다.

1. $\dim_{\mathbb{C}} L$을 구하라.
2. $\beta(h_\alpha)$와 $\alpha(h_\beta)$를 구하라.
3. $(\alpha, \alpha)$, $(\beta, \beta)$, $(\alpha, \beta)$를 구하라.
4. $\operatorname{Kil}_L(h_\alpha, h_\alpha)$와 $\operatorname{Kil}_L(h_\beta, h_\beta)$를 구하라.
:::

:::solution
**1.** $\Phi$가 $\mathfrak{t}^\vee$를 생성하므로([[root-space-decomposition|반단순 리 대수의 근 공간 분해]]의 (4)) $\alpha, \beta$는 $\mathfrak{t}^\vee$의 기저이고 $\dim_{\mathbb{C}} \mathfrak{t} = 2$이다. [[root-spaces-are-one-dimensional|근 공간은 1차원이다]]의 (3)에 의해 $\dim_{\mathbb{C}} L = 2 + 12 = 14$이다.

**2.** $\beta - \alpha \notin \Phi$이고 $\beta + \alpha$, $\beta + 2\alpha$, $\beta + 3\alpha$는 근이며 $\beta + 4\alpha$는 근이 아니다. [[root-strings-in-a-semisimple-lie-algebra|반단순 리 대수의 근열]]의 (1)에서 $q = 0$, $p = 3$이므로 $\beta(h_\alpha) = -3$이다. $\alpha - \beta \notin \Phi$이고 $\alpha + \beta \in \Phi$이며 $\alpha + 2\beta \notin \Phi$이므로 $\alpha(h_\beta) = 0 - 1 = -1$이다.

**3.** $s = (\alpha, \alpha)$라 하자. [[sl2-triple-of-a-root|근마다 있는 sl₂-삼중]]의 (2)의 (i)에 의해
$$
\frac{2(\beta, \alpha)}{(\alpha, \alpha)} = -3, \qquad \frac{2(\alpha, \beta)}{(\beta, \beta)} = -1
$$
이므로 $(\alpha, \beta) = -\frac{3}{2}s$, $(\beta, \beta) = 3s$이다. 따라서 $\alpha$, $\beta$, $\alpha + \beta$, $2\alpha + \beta$, $3\alpha + \beta$, $3\alpha + 2\beta$와 $\alpha$의 형식의 값은 차례로
$$
s, \ -\tfrac{3}{2}s, \ -\tfrac{1}{2}s, \ \tfrac{1}{2}s, \ \tfrac{3}{2}s, \ 0
$$
이다. 근 공간은 1차원이다의 (5)에서
$$
\begin{aligned}
s &= (\alpha, \alpha) = \sum_{\gamma \in \Phi}(\gamma, \alpha)^2 \\
&= 2s^2\Bigl(1 + \tfrac{9}{4} + \tfrac{1}{4} + \tfrac{1}{4} + \tfrac{9}{4}\Bigr) \\
&= 12s^2
\end{aligned}
$$
이다. $s \ne 0$이므로
$$
\begin{gathered}
(\alpha, \alpha) = \tfrac{1}{12}, \qquad (\beta, \beta) = \tfrac{1}{4}, \\
(\alpha, \beta) = -\tfrac{1}{8}
\end{gathered}
$$
이다.

**4.** $h_\alpha = \frac{2}{(\alpha, \alpha)}t_\alpha$이고 $\operatorname{Kil}_L(t_\alpha, t_\alpha) = (\alpha, \alpha)$이므로 $\operatorname{Kil}_L(h_\alpha, h_\alpha) = \frac{4}{(\alpha, \alpha)} = 48$이고, 같은 식으로 $\operatorname{Kil}_L(h_\beta, h_\beta) = 16$이다.

검산하자. $\operatorname{Kil}_L(h_\alpha, h_\alpha) = \sum_{\gamma \in \Phi}\gamma(h_\alpha)^2$이고 위의 순서로 $\gamma(h_\alpha)$는 $2, -3, -1, 1, 3, 0$이므로 $2(4 + 9 + 1 + 1 + 9 + 0) = 48$로 맞는다.
:::

:::exercise[합도 차도 근이 아닌 두 근]
$L$이 $\mathbb{C}$ 위의 유한차원 반단순 리 대수이고 $\mathfrak{t}$가 $L$의 극대 토랄 부분대수라 하자. $\alpha, \beta \in \Phi$이고 $\beta \ne \alpha$, $\beta \ne -\alpha$이다. $S_\alpha = L_\alpha + \operatorname{span}_{\mathbb{C}}(h_\alpha) + L_{-\alpha}$이고 $S_\beta$도 같다.

1. $[S_\alpha, S_\beta] = \{0_L\}$인 것은 정확히 $\alpha + \beta$와 $\alpha - \beta$가 모두 근이 아닐 때임을 보여라.
2. 1의 조건이 성립하면 $S_\alpha + S_\beta$가 $\mathfrak{sl}_2(\mathbb{C}) \oplus \mathfrak{sl}_2(\mathbb{C})$와 동형인 $L$의 부분 리 대수임을 보여라.
:::

:::solution
"근열의 (n)"은 [[root-strings-in-a-semisimple-lie-algebra|반단순 리 대수의 근열]]의 번호이다.

**1.** $\alpha + \beta \in \Phi$이면 근열의 (3)의 (i)에 의해 $[L_\alpha, L_\beta] = L_{\alpha + \beta} \ne \{0_L\}$이다. $\alpha - \beta \in \Phi$이면 같은 까닭으로 $[L_\alpha, L_{-\beta}] \ne \{0_L\}$이다. 따라서 $[S_\alpha, S_\beta] = \{0_L\}$이면 둘 다 근이 아니다.

거꾸로 둘 다 근이 아니라 하자. $-(\alpha + \beta)$와 $\beta - \alpha$도 근이 아니고, 네 합 $\pm\alpha \pm \beta$는 $0$이 아니다. 근열의 (3)의 (iii)에 의해 $L_{\pm\alpha}$와 $L_{\pm\beta}$ 사이의 네 괄호는 모두 $\{0_L\}$이다. $\beta$를 지나는 $\alpha$-근열에서 $p = q = 0$이므로 $\beta(h_\alpha) = 0$이고, 두 근을 바꾸어 $\alpha(h_\beta) = 0$이다. 따라서 $[h_\alpha, L_{\pm\beta}] = [h_\beta, L_{\pm\alpha}] = \{0_L\}$이다. $\mathfrak{t}$는 가환이므로 $[h_\alpha, h_\beta] = 0_L$이다. 생성하는 원소끼리의 괄호가 모두 $0_L$이므로 $[S_\alpha, S_\beta] = \{0_L\}$이다.

**2.** [[root-spaces-are-one-dimensional|근 공간은 1차원이다]]의 (4)의 (iii)에 의해 $S_\alpha$와 $S_\beta$는 $\mathfrak{sl}_2(\mathbb{C})$와 동형인 부분 리 대수이다. $x \in S_\alpha \cap S_\beta$이면 $x \in S_\beta$이므로 $x$는 $S_\alpha$의 모든 원소와 교환하고, $x \in S_\alpha$이므로 $x$는 $S_\alpha$의 중심에 속한다. $S_\alpha$는 단순이므로 $x = 0_L$이다.

$M = S_\alpha + S_\beta$라 하자. $[M, M] \subseteq [S_\alpha, S_\alpha] + [S_\beta, S_\beta] \subseteq M$이므로 $M$은 부분 리 대수이고, 벡터공간 $M$은 $S_\alpha$, $S_\beta$의 내부 직합이다. [[direct-sum-of-lie-algebras|리 대수의 직합]]의 (6)에 의해 $M$은 아이디얼 $S_\alpha$, $S_\beta$의 직합이고, 그 항목의 (4)의 (ii)에 의해 $M \cong S_\alpha \oplus S_\beta \cong \mathfrak{sl}_2(\mathbb{C}) \oplus \mathfrak{sl}_2(\mathbb{C})$이다.
:::

:::exercise[차원이 7 이하인 반단순 리 대수]
$L$이 $\mathbb{C}$ 위의 유한차원 반단순 리 대수이고 $\mathfrak{t}$가 $L$의 극대 토랄 부분대수라 하자.

1. $\dim_{\mathbb{C}} L \ge 3\dim_{\mathbb{C}} \mathfrak{t}$임을 보여라.
2. $\dim_{\mathbb{C}} L$은 $5$도 $7$도 아님을 보여라.
3. $\dim_{\mathbb{C}} L = 6$이면 $L \cong \mathfrak{sl}_2(\mathbb{C}) \oplus \mathfrak{sl}_2(\mathbb{C})$임을 보여라. 앞의 문제를 써도 된다.
:::

:::solution
$n = \dim_{\mathbb{C}} \mathfrak{t}$라 하자. "차원의 식"은 [[root-spaces-are-one-dimensional|근 공간은 1차원이다]]의 (3), 곧 $\dim_{\mathbb{C}} L = n + |\Phi|$이고 $|\Phi|$가 짝수라는 것이다.

**1.** [[root-space-decomposition|반단순 리 대수의 근 공간 분해]]의 (4)에 의해 근으로 된 $\mathfrak{t}^\vee$의 기저 $\alpha_1, \dots, \alpha_n$이 있다. $-\alpha_1, \dots, -\alpha_n$도 근이고, 일차독립이므로 이 $2n$개의 근은 서로 다르다. 따라서 $|\Phi| \ge 2n$이고 $\dim_{\mathbb{C}} L \ge 3n$이다.

**2.** 차원의 식에 의해 $\dim_{\mathbb{C}} L$과 $n$은 홀짝이 같다. $\dim_{\mathbb{C}} L$이 $5$나 $7$이면 1에 의해 $n \le 2$이고 $n$은 홀수이므로 $n = 1$이다. 그러면 $\mathfrak{t}^\vee$가 $1$차원이므로 근은 모두 한 근 $\alpha$의 스칼라배이고, 근 공간은 1차원이다의 (2)에 의해 $\Phi = \{\alpha, -\alpha\}$이다. $\dim_{\mathbb{C}} L = 1 + 2 = 3$이 되어 모순이다.

**3.** 1에 의해 $n \le 2$이고 $n$은 짝수이다. $n = 0$이면 $L = \{0_L\}$이므로([[toral-subalgebra|토랄 부분대수와 극대 토랄 부분대수]]의 (6)) $n = 2$이고 $|\Phi| = 4$이다. 1의 증명에서 $\Phi = \{\pm\alpha, \pm\beta\}$이고 $\alpha, \beta$는 일차독립이다. $\alpha + \beta$와 $\alpha - \beta$는 이 네 원소 가운데 어느 것과도 같지 않으므로 근이 아니다. 앞의 문제의 2에 의해 $S_\alpha + S_\beta$는 $\mathfrak{sl}_2(\mathbb{C}) \oplus \mathfrak{sl}_2(\mathbb{C})$와 동형이고, 그 차원이 $6$이므로 $L$ 전체이다.
:::

:::exercise[극대 토랄 부분대수의 한 원소와 교환하는 원소]
$L$이 $\mathbb{C}$ 위의 유한차원 반단순 리 대수이고 $\mathfrak{t}$가 $L$의 극대 토랄 부분대수이며 $h \in \mathfrak{t}$라 하자. $\Phi_h = \{\alpha \in \Phi : \alpha(h) = 0\}$, $K = C_L(h)$로 둔다.

1. $K$가 $\mathfrak{t}$와 $\alpha \in \Phi_h$인 근 공간 $L_\alpha$들의 내부 직합임을 보이고, $\dim_{\mathbb{C}} K - \dim_{\mathbb{C}} \mathfrak{t}$가 짝수임을 보여라.
2. 모든 $\alpha \in \Phi_h$에서 $\alpha(t) = 0$인 $t \in \mathfrak{t}$ 전체를 $\mathfrak{z}$라 하자. $\operatorname{Rad} K = Z(K) = \mathfrak{z}$임을 보여라.
3. $L = \mathfrak{sl}_3(\mathbb{C})$이고 $\mathfrak{t}$가 $L$의 대각행렬 전체이며 $h = \operatorname{diag}(1, 1, -2)$일 때 $K$와 $\operatorname{Rad} K$를 구하고, $K \cong \mathfrak{gl}_2(\mathbb{C})$임을 보여라. ($\mathfrak{t}$가 극대 토랄 부분대수라는 것은 써도 된다.)
:::

:::solution
**1.** [[root-space-decomposition|반단순 리 대수의 근 공간 분해]]의 (1)에 따라 $x = t + \sum_{\alpha \in \Phi} x_\alpha$($t \in \mathfrak{t}$, $x_\alpha \in L_\alpha$)로 쓰면 $[h, x] = \sum_{\alpha \in \Phi}\alpha(h)x_\alpha$이다. 이것이 $0_L$인 것은 정확히 $\alpha(h) \ne 0$인 모든 $\alpha$에서 $x_\alpha = 0_L$일 때이다. 따라서 앞의 말이 성립한다. 근 공간은 $1$차원이므로([[root-spaces-are-one-dimensional|근 공간은 1차원이다]]의 (1)) 차원의 차이는 $|\Phi_h|$이다. $\alpha \in \Phi_h$이면 $-\alpha \in \Phi_h$이고 $-\alpha \ne \alpha$이므로 $\Phi_h$는 둘씩 짝지어지고 $|\Phi_h|$는 짝수이다.

**2.** *$Z(K) = \mathfrak{z}$.* $z \in Z(K)$이면 $\mathfrak{t} \subseteq K$이므로 $z \in C_L(\mathfrak{t}) = \mathfrak{t}$이고, $\alpha \in \Phi_h$이면 $L_\alpha \subseteq K$이므로 $\alpha(z)x = [z, x] = 0_L$($x \in L_\alpha$)에서 $\alpha(z) = 0$이다. 거꾸로 $\mathfrak{z}$의 원소는 $\mathfrak{t}$, 그리고 $\alpha \in \Phi_h$인 모든 $L_\alpha$와 교환하므로 1에 의해 $Z(K)$에 속한다.

*$\operatorname{Rad} K = Z(K)$.* $Z(K)$는 가환 아이디얼이므로 $Z(K) \subseteq \operatorname{Rad} K$이다. $A = \operatorname{Rad} K$라 하자. $\mathfrak{t} \subseteq K$이고 $A$는 $K$의 아이디얼이므로 모든 $t \in \mathfrak{t}$, $a \in A$에서 $[t, a] \in A$이다. [[toral-subalgebra|토랄 부분대수와 극대 토랄 부분대수]]의 (5)의 (i)에 의해 $A$는 $A \cap \mathfrak{t}$와 $A \cap L_\alpha$($\alpha \in \Phi_h$)들의 내부 직합이다.

$\alpha \in \Phi_h$이고 $A \cap L_\alpha \ne \{0_L\}$이라 하자. $L_\alpha$는 $1$차원이므로 $L_\alpha \subseteq A$이다. $\alpha$의 $\mathfrak{sl}_2$-삼중 $e_\alpha, h_\alpha, f_\alpha$는 모두 $K$에 속하고 $e_\alpha \in A$이므로 $h_\alpha = [e_\alpha, f_\alpha] \in A$, $f_\alpha = -\frac{1}{2}[h_\alpha, f_\alpha] \in A$이다. 그러면 $A$가 $\mathfrak{sl}_2(\mathbb{C})$와 동형인 부분 리 대수를 포함하는데([[sl2-triple-of-a-root|근마다 있는 sl₂-삼중]]의 (4)), $\mathfrak{sl}_2(\mathbb{C})$는 단순이라 가해가 아니므로 [[solvable-lie-algebra|가해 리 대수]]의 (3)의 (i)에 어긋난다.

따라서 $A \subseteq \mathfrak{t}$이다. $a \in A$, $\alpha \in \Phi_h$, $x \in L_\alpha$이면 $\alpha(a)x = [a, x] \in A \cap L_\alpha = \{0_L\}$이므로 $\alpha(a) = 0$이다. 곧 $A \subseteq \mathfrak{z} = Z(K)$이다.

**3.** $h$와 교환하는 행렬은 $(1, 3)$, $(2, 3)$, $(3, 1)$, $(3, 2)$ 성분이 $0$인 행렬이다. 대각합이 $0$이어야 하므로
$$
K = \Bigl\{\begin{pmatrix} A & 0 \\ 0 & -\operatorname{tr} A \end{pmatrix} : A \in \mathfrak{gl}_2(\mathbb{C})\Bigr\}
$$
이다. $A$를 이 행렬로 보내는 함수는 선형이고 전단사이다. 괄호의 대각합은 $0$이고 $1 \times 1$ 블록끼리는 교환하므로 괄호도 보존한다. 따라서 $K \cong \mathfrak{gl}_2(\mathbb{C})$이다. 차원의 차이는 $4 - 2 = 2$로 1과 맞는다.

$\operatorname{diag}(a_1, a_2, a_3)$과 $(1, 2)$ 성분만 $1$이고 나머지가 $0$인 행렬의 괄호는 그 행렬의 $a_1 - a_2$배이므로, $\Phi_h$는 값이 $a_1 - a_2$인 근과 그 부호를 바꾼 근으로 되어 있다. 2에 의해 $\operatorname{Rad} K$는 $a_1 = a_2$이고 대각합이 $0$인 대각행렬 전체, 곧 $\operatorname{span}_{\mathbb{C}}(h)$이다. $\operatorname{Rad} \mathfrak{gl}_2(\mathbb{C}) = \operatorname{span}_{\mathbb{C}}(I_2)$와 맞는다.
:::

:::exercise[표현의 동시 고윳값과 근]
$L$이 $\mathbb{C}$ 위의 유한차원 반단순 리 대수이고 $\mathfrak{t}$가 $L$의 극대 토랄 부분대수이며 $(V, \sigma)$가 $L$의 표현이라 하자. $\lambda \in \mathfrak{t}^\vee$에 대하여
$$
\begin{aligned}
V_\lambda = \{v \in V : \ &\text{모든 } h \in \mathfrak{t}\text{에서} \\
&\sigma(h)v = \lambda(h)v\}
\end{aligned}
$$
라 하고, $V_\lambda \ne \{0_V\}$인 $\lambda$ 전체의 집합을 $\Pi$라 하자.

1. $\Pi$는 유한집합이고, $V$는 $\lambda \in \Pi$인 $V_\lambda$들의 내부 직합임을 보여라. 또 $\alpha \in \Phi$, $x \in L_\alpha$, $v \in V_\lambda$이면 $\sigma(x)v \in V_{\lambda + \alpha}$임을 보여라.
2. $\lambda \in \Pi$이고 $\alpha \in \Phi$이면 $\lambda(h_\alpha)$는 정수이고 $\lambda - \lambda(h_\alpha)\alpha \in \Pi$임을 보여라.
3. $L = \mathfrak{sl}_3(\mathbb{C})$이고 $\mathfrak{t}$가 $L$의 대각행렬 전체이며 $(V, \sigma)$가 표준 표현이라 하자. $\Pi$를 구하고, $\alpha(\operatorname{diag}(a_1, a_2, a_3)) = a_1 - a_2$인 근 $\alpha$에 대하여 2의 $\lambda$를 $\lambda - \lambda(h_\alpha)\alpha$로 보내는 것이 $\Pi$의 원소를 어떻게 옮기는지 말하라.
:::

:::solution
**1.** $h \in \mathfrak{t}$이면 $h$는 ad-대각화 가능이므로 [[jordan-decomposition-in-representations|표현에서의 조르당 분해]]의 (3)의 (i)에 의해 $\sigma(h)$는 대각화 가능이다. $\mathfrak{t}$는 가환이므로 $\sigma(h)$들은 서로 교환한다. [[commuting-diagonalizable-maps-over-c|교환하는 대각화 가능 사상]]의 (3)의 (i)에서 앞의 말을 얻는다. $x \in L_\alpha$, $v \in V_\lambda$이고 $h \in \mathfrak{t}$이면
$$
\begin{aligned}
\sigma(h)\sigma(x)v &= \sigma([h, x])v + \sigma(x)\sigma(h)v \\
&= \bigl(\alpha(h) + \lambda(h)\bigr)\sigma(x)v
\end{aligned}
$$
이므로 $\sigma(x)v \in V_{\lambda + \alpha}$이다.

**2.** $e_\alpha, h_\alpha, f_\alpha$가 $\alpha$의 $\mathfrak{sl}_2$-삼중이고 $\psi : \mathfrak{sl}_2(\mathbb{C}) \to L$이 [[sl2-triple-of-a-root|근마다 있는 sl₂-삼중]]의 (4)의 준동형이라 하자. $(V, \sigma \circ \psi)$는 $\mathfrak{sl}_2(\mathbb{C})$의 표현이고 $H$는 $\sigma(h_\alpha)$로 작용한다. $v \in V_\lambda$, $v \ne 0_V$를 잡으면 $\sigma(h_\alpha)v = \lambda(h_\alpha)v$이므로 [[decomposition-of-sl2-representations|sl₂(ℂ)의 표현의 분해]]의 (2)에 의해 $j = \lambda(h_\alpha)$는 정수이다.

$j \ge 0$이면 그 항목의 (4)의 (iii)에 의해 $\sigma(f_\alpha)^jv \ne 0_V$이다. $f_\alpha \in L_{-\alpha}$이므로 1에 의해 이 벡터는 $V_{\lambda - j\alpha}$에 속한다. 따라서 $\lambda - j\alpha \in \Pi$이다. $j < 0$이면 근 $-\alpha$를 쓴다. $h_{-\alpha} = -h_\alpha$이므로 $\lambda(h_{-\alpha}) = -j > 0$이고, 방금 보인 것에 의해 $\lambda - (-j)(-\alpha) = \lambda - j\alpha \in \Pi$이다.

**3.** $\mathfrak{t}$가 극대 토랄 부분대수임을 먼저 확인하자. 대각행렬 $h$의 $\operatorname{ad}(h)$는 $\mathfrak{t}$에서 $0$이고 $E_{j,k}$($j \ne k$)를 두 대각성분의 차이만큼 곱하므로 $\mathfrak{t}$는 토랄 부분대수이다. $\operatorname{diag}(1, 0, -1)$과 교환하는 행렬은 대각행렬뿐이므로 $C_L(\mathfrak{t}) = \mathfrak{t}$이고, [[centralizer-of-a-maximal-toral-subalgebra|극대 토랄 부분대수의 중심화]]의 (3)에 의해 극대이다.

$\lambda_k(\operatorname{diag}(a_1, a_2, a_3)) = a_k$라 하면 $e_k \in V_{\lambda_k}$이고 $e_1, e_2, e_3$은 $\mathbb{C}^3$의 기저이다. $\lambda_1, \lambda_2, \lambda_3$은 $\operatorname{diag}(1, 0, -1)$에서의 값이 달라 서로 다르므로 $\Pi = \{\lambda_1, \lambda_2, \lambda_3\}$이다.

$\alpha = \lambda_1 - \lambda_2$이고 $E_{1,2} \in L_\alpha$, $E_{2,1} \in L_{-\alpha}$이다. $[E_{1,2}, E_{2,1}] = \operatorname{diag}(1, -1, 0)$에서 $\alpha$의 값은 $2$이므로 근마다 있는 sl₂-삼중의 (2)의 (iii)에 의해 $h_\alpha = \operatorname{diag}(1, -1, 0)$이다. $\lambda_1(h_\alpha) = 1$, $\lambda_2(h_\alpha) = -1$, $\lambda_3(h_\alpha) = 0$이므로
$$
\begin{aligned}
\lambda_1 - \alpha &= \lambda_2, \\
\lambda_2 + \alpha &= \lambda_1, \\
\lambda_3 - 0 \cdot \alpha &= \lambda_3
\end{aligned}
$$
이다. 곧 $\lambda_1$과 $\lambda_2$를 맞바꾸고 $\lambda_3$은 그대로 둔다.
:::
