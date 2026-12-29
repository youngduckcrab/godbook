---
written_by: Claude
status: reviewed
added: 2026-12-29
---

:::exercise[긴 근과 짧은 근의 sl₂ 로 표준 표현 나누기]
$L$이 $\mathfrak{so}_5(\mathbb{C})$이거나 $\mathfrak{sp}_4(\mathbb{C})$라 하고, $\mathfrak{t}$는 $L$의 대각행렬 전체라 하자. 근 $\alpha$의 $\mathfrak{sl}_2$-삼중 $e_\alpha, h_\alpha, f_\alpha$가 주는 준동형 $\psi : \mathfrak{sl}_2(\mathbb{C}) \to L$로, $L$의 행렬이 작용하는 $\mathbb{C}^n$($n = 5$이거나 $n = 4$)을 $\mathfrak{sl}_2(\mathbb{C})$의 표현으로 보자. 다음 근마다 이 표현을 기약 표현 $\mathcal{V}_m$의 직합으로 나타내라.

1. $\mathfrak{so}_5(\mathbb{C})$의 긴 근 $\varepsilon_1 + \varepsilon_2$와 짧은 근 $\varepsilon_1$
2. $\mathfrak{sp}_4(\mathbb{C})$의 긴 근 $2\varepsilon_1$과 짧은 근 $\varepsilon_1 + \varepsilon_2$
3. $\mathfrak{so}_5(\mathbb{C})$의 짧은 근의 삼중이 $\mathbb{C}^5$에 주는 표현에는 $\mathcal{V}_1$이 나오지 않는다. 다른 짧은 근을 골라도 그런가?
:::

:::solution
$\psi(H) = h_\alpha$는 대각행렬이므로 $V_{(j)}$는 $h_\alpha$의 대각성분이 $j$인 자리의 표준기저 벡터가 생성하는 공간이다. [[decomposition-of-sl2-representations|sl₂(ℂ)의 표현의 분해]]의 (3)에 의해 $\mathcal{V}_m$은 $\dim V_{(m)} - \dim V_{(m+2)}$번 나온다. $h_\alpha$는 [[roots-of-orthogonal-and-symplectic|직교 리 대수와 심플렉틱 리 대수의 근계]]의 (3)에서 읽는다.

**1.** $h_{\varepsilon_1 + \varepsilon_2} = d_1 + d_2 = \operatorname{diag}(1, 1, 0, -1, -1)$이므로 $\dim V_{(0)} = 1$, $\dim V_{(1)} = 2$이고 $2$ 이상의 고윳값은 없다. 따라서
$$
\mathbb{C}^5 \cong \mathcal{V}_1 \oplus \mathcal{V}_1 \oplus \mathcal{V}_0
$$
이다. $h_{\varepsilon_1} = 2d_1 = \operatorname{diag}(2, 0, 0, 0, -2)$이므로 $\dim V_{(0)} = 3$, $\dim V_{(1)} = 0$, $\dim V_{(2)} = 1$이고
$$
\mathbb{C}^5 \cong \mathcal{V}_2 \oplus \mathcal{V}_0 \oplus \mathcal{V}_0
$$
이다.

**2.** $h_{2\varepsilon_1} = d_1 = \operatorname{diag}(1, 0, 0, -1)$이므로 $\mathbb{C}^4 \cong \mathcal{V}_1 \oplus \mathcal{V}_0 \oplus \mathcal{V}_0$이다. $h_{\varepsilon_1 + \varepsilon_2} = \operatorname{diag}(1, 1, -1, -1)$이므로 $\mathbb{C}^4 \cong \mathcal{V}_1 \oplus \mathcal{V}_1$이다.

**3.** 그렇다. $\mathfrak{so}_5(\mathbb{C})$의 짧은 근은 $\pm\varepsilon_1$, $\pm\varepsilon_2$이고 $h_\alpha$는 $\pm 2d_1$, $\pm 2d_2$이다. 네 경우 모두 대각성분은 $2$가 하나, $-2$가 하나, $0$이 셋이므로 1과 같은 분해를 얻는다.
:::

:::exercise[대각행렬이 하나도 없는 직교 리 대수]
$L = \mathfrak{o}(I_4)$, 곧 $A^T = -A$인 $4 \times 4$ 복소행렬 전체의 리 대수라 하자. $R_1 = E_{1,2} - E_{2,1}$, $R_2 = E_{3,4} - E_{4,3}$으로 둔다.

1. $L$에 드는 대각행렬은 $O$뿐임을 보여라.
2. $S$를 네 열이 차례로 다음과 같은 행렬이라 하자.
   $$
   \begin{aligned}
   &(1, \mathrm{i}, 0, 0), \quad (0, 0, 1, \mathrm{i}), \\
   &\tfrac{1}{2}(0, 0, 1, -\mathrm{i}), \quad \tfrac{1}{2}(1, -\mathrm{i}, 0, 0)
   \end{aligned}
   $$
   $S^TS = Q_4^+$임을 확인하고, $a, b \in \mathbb{C}$에 대하여 $S^{-1}(aR_1 + bR_2)S$를 구하라.
3. $T = \operatorname{span}_{\mathbb{C}}(R_1, R_2)$가 $L$의 극대 토랄 부분대수임을 보이고, $T$에 관한 근의 $aR_1 + bR_2$에서의 값을 모두 구하라.
4. 근 $\alpha$마다 $h_\alpha$를 $R_1$, $R_2$로 나타내라.
:::

:::solution
**1.** $A^T = -A$이면 대각성분은 $a_{i,i} = -a_{i,i}$이므로 모두 $0$이다.

**2.** $S$의 열을 $s_1, s_2, s_3, s_4$라 하면 $S^TS$의 $(j, k)$ 성분은 좌표끼리 곱해 더한 것이다(켤레를 쓰지 않는다). $s_1, s_4$는 앞의 두 좌표에만, $s_2, s_3$은 뒤의 두 좌표에만 $0$이 아닌 성분이 있다. 같은 열끼리는 $1 + \mathrm{i}^2 = 0$이고, $s_1$과 $s_4$, $s_2$와 $s_3$에서는 $\frac{1}{2}(1 - \mathrm{i}^2) = 1$이다. 나머지는 $0$이므로 $S^TS = Q_4^+$이다.

$R_1$은 $(x_1, x_2, x_3, x_4)$를 $(x_2, -x_1, 0, 0)$으로 보내므로
$$
\begin{aligned}
R_1s_1 &= (\mathrm{i}, -1, 0, 0) = \mathrm{i}s_1, \\
R_1s_4 &= -\mathrm{i}s_4
\end{aligned}
$$
이고 $R_1s_2 = R_1s_3 = 0$이다. 같은 방법으로 $R_2s_2 = \mathrm{i}s_2$, $R_2s_3 = -\mathrm{i}s_3$, $R_2s_1 = R_2s_4 = 0$이다. 따라서
$$
\begin{aligned}
&S^{-1}(aR_1 + bR_2)S \\
&= \operatorname{diag}(\mathrm{i}a, \mathrm{i}b, -\mathrm{i}b, -\mathrm{i}a)
\end{aligned}
$$
이다.

**3.** [[lie-algebra-of-a-bilinear-form|쌍선형 형식의 리 대수]]의 (2)에 의해 $\varphi(A) = S^{-1}AS$는 $L$에서 $\mathfrak{o}(Q_4^+) = \mathfrak{so}_4(\mathbb{C})$로의 리 대수의 동형사상이다. $\mathfrak{t}$를 $\mathfrak{so}_4(\mathbb{C})$의 대각행렬 전체라 하면 2의 결과는
$$
\varphi(aR_1 + bR_2) = \mathrm{i}a\,d_1 + \mathrm{i}b\,d_2
$$
이고, $d_1, d_2$는 $\mathfrak{t}$의 기저이므로 $\varphi(T) = \mathfrak{t}$이다. [[roots-of-orthogonal-and-symplectic|직교 리 대수와 심플렉틱 리 대수의 근계]]의 (1)에 의해 $\mathfrak{t}$는 극대 토랄 부분대수이므로, [[toral-subalgebra|토랄 부분대수와 극대 토랄 부분대수]]의 (7)에 의해 $T$도 극대 토랄 부분대수이다.

$\mathfrak{so}_4(\mathbb{C})$의 근은 $\pm(\varepsilon_1 - \varepsilon_2)$, $\pm(\varepsilon_1 + \varepsilon_2)$이다. [[root-space-decomposition|반단순 리 대수의 근 공간 분해]]의 (7)을 $\varphi^{-1}$에 쓰면 $T$에 관한 근의 $aR_1 + bR_2$에서의 값은
$$
\pm\mathrm{i}(a - b), \qquad \pm\mathrm{i}(a + b)
$$
이다.

**4.** $\varphi$는 $h_\alpha$를 대응하는 근의 것으로 보낸다([[root-system-of-a-semisimple-lie-algebra|반단순 리 대수의 근계]]의 (6)). $\varphi(R_1) = \mathrm{i}d_1$이므로 $\varphi^{-1}(d_1) = -\mathrm{i}R_1$이고, 같은 까닭으로 $\varphi^{-1}(d_2) = -\mathrm{i}R_2$이다. $h_{\varepsilon_1 \mp \varepsilon_2} = d_1 \mp d_2$이므로

| 근의 값 | $h_\alpha$ |
|---|---|
| $\mathrm{i}(a - b)$ | $-\mathrm{i}(R_1 - R_2)$ |
| $\mathrm{i}(a + b)$ | $-\mathrm{i}(R_1 + R_2)$ |

이고, 부호를 바꾼 근에서는 $h_\alpha$의 부호도 바뀐다. 예를 들어 첫째 줄에서 $a = -\mathrm{i}$, $b = \mathrm{i}$를 넣으면 $\mathrm{i}(-2\mathrm{i}) = 2$로, $\alpha(h_\alpha) = 2$와 맞는다.
:::

:::exercise[계수에 견주어 가장 작은 차원]
$L$이 $\mathbb{C}$ 위의 유한차원 반단순 리 대수이고 $\mathfrak{t}$가 $L$의 극대 토랄 부분대수이며 $\ell = \dim_{\mathbb{C}} \mathfrak{t}$라 하자.

1. $\dim_{\mathbb{C}} L - \ell$은 짝수이고 $\dim_{\mathbb{C}} L \ge 3\ell$임을 보여라.
2. $\dim_{\mathbb{C}} L = 3\ell$이면 $L$은 $\mathfrak{sl}_2(\mathbb{C})$와 동형인 아이디얼 $\ell$개의 직합임을 보여라.
:::

:::solution
$\Phi$를 $\mathfrak{t}$에 관한 $L$의 근계라 하고, $\{\alpha_1, \dots, \alpha_\ell\}$을 그 밑이라 하자($\alpha_i$는 서로 다르다). $\ell = 0$이면 $L = \{0_L\}$이고 두 주장은 분명하므로 $\ell \ge 1$이라 하자.

**1.** [[root-spaces-are-one-dimensional|근 공간은 1차원이다]]의 (3)에 의해 $\dim_{\mathbb{C}} L - \ell = |\Phi|$이고 이것은 짝수이다. $\pm\alpha_1, \dots, \pm\alpha_\ell$은 서로 다른 근 $2\ell$개이므로 $|\Phi| \ge 2\ell$이고 $\dim_{\mathbb{C}} L \ge 3\ell$이다.

**2.** 이때 $\Phi = \{\pm\alpha_1, \dots, \pm\alpha_\ell\}$이다. $i \ne j$라 하자. $\alpha_i$와 $\alpha_j$는 일차독립이므로 $\pm\alpha_i \pm \alpha_j$는 어느 $\pm\alpha_k$와도 같지 않고 $0$도 아니다. 따라서 네 벡터는 모두 근이 아니다. [[root-strings-in-a-semisimple-lie-algebra|반단순 리 대수의 근열]]의 (1)의 (ii)에서 $p = q = 0$이므로 $\alpha_j(h_{\alpha_i}) = 0$이고, (3)의 (iii)에 의해 $\pm\alpha_i$의 근 공간과 $\pm\alpha_j$의 근 공간은 교환한다.

$S_i = L_{\alpha_i} + \operatorname{span}_{\mathbb{C}}(h_{\alpha_i}) + L_{-\alpha_i}$로 두면 이것은 $\mathfrak{sl}_2(\mathbb{C})$와 동형인 부분 리 대수이다(근 공간은 1차원이다의 (4)의 (iii)). $i \ne j$이면 $h_{\alpha_i}$는 $L_{\pm\alpha_j}$에 $\pm\alpha_j(h_{\alpha_i}) = 0$배로 작용하고 $h_{\alpha_i}$와 $h_{\alpha_j}$는 교환하므로, 위와 합쳐 $[S_i, S_j] = \{0_L\}$이다. $h_{\alpha_1}, \dots, h_{\alpha_\ell}$은 $\mathfrak{t}$의 기저이므로([[root-system-of-a-semisimple-lie-algebra|반단순 리 대수의 근계]]의 (5)의 (i)) 근 공간 분해에 의해 벡터공간 $L$은 $S_1, \dots, S_\ell$의 내부 직합이다. [[direct-sum-of-lie-algebras|리 대수의 직합]]의 (6)에 의해 모든 $S_i$는 아이디얼이고 $L$은 이들의 직합이다.
:::

:::exercise[세 계열에 함께 들어 있는 𝔤𝔩ₘ]
$L$이 $\mathfrak{so}_{2m+1}(\mathbb{C})$($m \ge 1$), $\mathfrak{sp}_{2m}(\mathbb{C})$($m \ge 1$), $\mathfrak{so}_{2m}(\mathbb{C})$($m \ge 2$) 가운데 하나라 하고, $h = d_1 + d_2 + \cdots + d_m$이라 하자.

1. $h$의 중심화 부분 리 대수 $C_L(h)$는 $1 \le i, j \le m$인 $F_{i,j}$ 전체를 기저로 가짐을 보여라. 차원은 얼마인가?
2. $A = (a_{i,j}) \in \mathfrak{gl}_m(\mathbb{C})$를 $\sum_{i,j=1}^{m} a_{i,j}F_{i,j}$로 보내는 함수가 $\mathfrak{gl}_m(\mathbb{C})$에서 $C_L(h)$로의 리 대수의 동형사상임을 보여라.
3. $L$은 반단순이지만 $C_L(h)$는 반단순이 아님을 보여라.
:::

:::solution
$\mathfrak{t}$를 $L$의 대각행렬 전체라 하자.

**1.** $x \in L$을 $\mathfrak{t}$의 원소와 근 벡터의 합으로 쓰면, $h \in \mathfrak{t}$이므로 $[h, x]$는 근 $\alpha$의 성분을 $\alpha(h)$배 한 것이다. 따라서 $C_L(h)$는 $\mathfrak{t}$와 $\alpha(h) = 0$인 근의 $L_\alpha$의 합이다. 모든 $i$에서 $\varepsilon_i(h) = 1$이므로 근의 값은 다음과 같다.

| 근 | $h$에서의 값 |
|---|---|
| $\varepsilon_i - \varepsilon_j$ | $0$ |
| $\pm(\varepsilon_i + \varepsilon_j)$ | $\pm 2$ |
| $\pm\varepsilon_i$ | $\pm 1$ |
| $\pm 2\varepsilon_i$ | $\pm 2$ |

그러므로 $C_L(h)$는 $\mathfrak{t}$와 $L_{\varepsilon_i - \varepsilon_j}$($i \ne j$)의 합이다. [[roots-of-orthogonal-and-symplectic|직교 리 대수와 심플렉틱 리 대수의 근계]]의 (2)에 의해 $L_{\varepsilon_i - \varepsilon_j}$는 $F_{i,j}$가 생성하고, $\eta_i\eta_i = 1$이므로 $F_{i,i} = E_{i,i} - E_{i^*,i^*} = d_i$이며 $d_1, \dots, d_m$은 $\mathfrak{t}$의 기저이다. 따라서 $F_{i,j}$($1 \le i, j \le m$)는 $C_L(h)$의 기저이고 차원은 $m^2$이다.

**2.** 1에 의해 이 함수는 벡터공간의 동형사상이다. 괄호를 확인하자. $1 \le i, j, k, l \le m$이면 $\eta_i\eta_j = 1$이므로 $F_{i,j} = E_{i,j} - E_{j^*,i^*}$이다. $i, j, k, l \le m$이고 별을 붙인 번호는 $m$보다 크므로 $E_{i,j}$와 $E_{l^*,k^*}$의 곱은 어느 순서로도 $O$이다. $\delta_{j,k}$를 $j = k$이면 $1$, 아니면 $0$이라 하면
$$
\begin{aligned}
&[F_{i,j}, F_{k,l}] \\
&= [E_{i,j}, E_{k,l}] + [E_{j^*,i^*}, E_{l^*,k^*}] \\
&= \delta_{j,k}E_{i,l} - \delta_{l,i}E_{k,j} \\
&\quad + \delta_{l,i}E_{j^*,k^*} - \delta_{j,k}E_{l^*,i^*} \\
&= \delta_{j,k}F_{i,l} - \delta_{l,i}F_{k,j}
\end{aligned}
$$
이다. 이것은 $\mathfrak{gl}_m(\mathbb{C})$에서 $[E_{i,j}, E_{k,l}] = \delta_{j,k}E_{i,l} - \delta_{l,i}E_{k,j}$를 보낸 것과 같다. $E_{i,j}$가 $\mathfrak{gl}_m(\mathbb{C})$를 생성하므로 이 함수는 리 대수의 동형사상이다([[lie-algebra|리 대수]]의 (7)의 (iii)).

**3.** $L$이 반단순이라는 것은 직교 리 대수와 심플렉틱 리 대수의 근계의 (1)이다. $h$는 $C_L(h)$의 원소이고 $C_L(h)$의 모든 원소와 교환하므로 $C_L(h)$의 중심에 들며, $h \ne O$이다. 반단순 리 대수의 중심은 영벡터뿐이므로([[radical-of-a-lie-algebra|리 대수의 근기와 반단순 리 대수]]의 (3)) $C_L(h)$는 반단순이 아니다. $m = 1$이면 $C_L(h) = \mathfrak{t}$는 $1$차원이다.
:::

:::exercise[직교 리 대수와 심플렉틱 리 대수의 킬링 형식]
$L$이 $\mathfrak{so}_n(\mathbb{C})$($n \ge 3$)이면 $c = n - 2$, $\mathfrak{sp}_{2m}(\mathbb{C})$($m \ge 1$)이면 $c = 2m + 2$로 두자. $\mathfrak{t}$는 $L$의 대각행렬 전체이고 $\Phi$는 $\mathfrak{t}$에 관한 $L$의 근계이다.

1. $h, h' \in \mathfrak{t}$이면 $\operatorname{Kil}_L(h, h') = c\operatorname{tr}(hh')$임을 보여라.
2. $b(A, B) = \operatorname{Kil}_L(A, B) - c\operatorname{tr}(AB)$로 두자. 모든 $h \in \mathfrak{t}$, $B \in L$에서 $b(h, B) = 0$임을 보여라.
3. 모든 $A, B \in L$에서 $\operatorname{Kil}_L(A, B) = c\operatorname{tr}(AB)$임을 보여라.
:::

:::solution
**1.** $\mathfrak{so}_{2m+1}(\mathbb{C})$, $\mathfrak{sp}_{2m}(\mathbb{C})$, $\mathfrak{so}_{2m}(\mathbb{C})$를 차례로 (B), (C), (D)라 하자. $h = \sum_i x_id_i$, $h' = \sum_i y_id_i$라 하고 $s = \sum_{i=1}^{m} x_iy_i$로 둔다. $d_i^2 = E_{i,i} + E_{i^*,i^*}$이고 $i \ne j$이면 $d_id_j = O$이므로 $\operatorname{tr}(hh') = 2s$이다.

[[root-spaces-are-one-dimensional|근 공간은 1차원이다]]의 (5)에 의해 $\operatorname{Kil}_L(h, h') = \sum_{\beta \in \Phi} \beta(h)\beta(h')$이다. $i < j$인 쌍마다 네 근 $\pm(\varepsilon_i - \varepsilon_j)$, $\pm(\varepsilon_i + \varepsilon_j)$의 몫은
$$
\begin{aligned}
&2(x_i - x_j)(y_i - y_j) \\
&\quad + 2(x_i + x_j)(y_i + y_j) \\
&= 4(x_iy_i + x_jy_j)
\end{aligned}
$$
이다. 번호 $i$는 $m - 1$개의 쌍에 나오므로 이 몫을 모두 더하면 $4(m - 1)s$이다. 여기에 (B)에서는 $\pm\varepsilon_i$의 몫 $2s$, (C)에서는 $\pm 2\varepsilon_i$의 몫 $8s$를 더한다. 따라서 값은

| 경우 | $\operatorname{Kil}_L(h, h')$ | $c$ |
|---|---|---|
| (B) | $(4m - 2)s$ | $2m - 1$ |
| (C) | $(4m + 4)s$ | $2m + 2$ |
| (D) | $(4m - 4)s$ | $2m - 2$ |

이고, 모두 $c \cdot 2s = c\operatorname{tr}(hh')$이다.

**2.** $\operatorname{Kil}_L$과, $L$의 행렬이 $\mathbb{C}^n$에 작용하는 표현의 대각합 형식 $\operatorname{tr}(AB)$는 모두 불변인 대칭 쌍선형 범함수이므로([[invariant-forms-and-the-killing-form|불변 형식과 킬링 형식]]의 (2)) $b$도 그렇다. $B \in \mathfrak{t}$이면 1에 의해 $b(h, B) = 0$이다. $B \in L_\alpha$, $\alpha \in \Phi$이면 $\alpha(h') \ne 0$인 $h' \in \mathfrak{t}$를 잡아
$$
\begin{aligned}
\alpha(h')\,b(h, B) &= b(h, [h', B]) \\
&= b([h, h'], B) = 0
\end{aligned}
$$
을 얻으므로 $b(h, B) = 0$이다. $L$은 $\mathfrak{t}$와 근 공간의 합이므로 모든 $B \in L$에서 성립한다.

**3.** $I = \{A \in L : \text{모든 } B \in L\text{에서 } b(A, B) = 0\}$은 불변 형식과 킬링 형식의 (3)에 의해 $L$의 아이디얼이고, 2에 의해 $\mathfrak{t} \subseteq I$이다. $\alpha \in \Phi$이고 $x \in L_\alpha$이면 $h_\alpha \in I$이므로 $2x = [h_\alpha, x] \in I$이다. 따라서 $I$는 $\mathfrak{t}$와 모든 근 공간을 포함하고 $I = L$이다. 이 논법은 $L$이 단순이라는 것을 쓰지 않으므로 $\mathfrak{so}_4(\mathbb{C})$에도 통한다.
:::

:::exercise[근의 일부로 만드는 부분 리 대수]
$L$이 $\mathbb{C}$ 위의 유한차원 반단순 리 대수, $\mathfrak{t}$가 그 극대 토랄 부분대수, $\Phi$가 $\mathfrak{t}$에 관한 $L$의 근계라 하자. $\Psi \subseteq \Phi$에 대하여 $M_\Psi$를 $\mathfrak{t}$와 $L_\alpha$($\alpha \in \Psi$) 전체의 합이라 하자.

1. $-\Psi = \Psi$라 하자. $M_\Psi$가 $L$의 부분 리 대수인 것은 정확히 다음이 성립할 때임을 보여라: $\alpha, \beta \in \Psi$이고 $\alpha + \beta \in \Phi$이면 $\alpha + \beta \in \Psi$이다.
2. $m \ge 2$이고 $L = \mathfrak{so}_{2m+1}(\mathbb{C})$라 하자. $\Psi$가 긴 근 $\pm\varepsilon_i \pm \varepsilon_j$($i < j$) 전체이면 $M_\Psi$는 $\mathfrak{so}_{2m}(\mathbb{C})$와 동형인 부분 리 대수임을 보여라.
3. $m \ge 2$이고 $L = \mathfrak{sp}_{2m}(\mathbb{C})$라 하자. $\Psi$가 긴 근 $\pm 2\varepsilon_i$ 전체이면 $M_\Psi$는 $\mathfrak{sl}_2(\mathbb{C})$ $m$개의 직합과 동형임을 보여라.
4. 2와 3의 리 대수에서 $\Psi$를 짧은 근 전체로 바꾸면 $M_\Psi$가 부분 리 대수가 아님을 보여라.
:::

:::solution
**1.** *충분하다.* $M_\Psi$의 두 원소의 괄호는 $[\mathfrak{t}, \mathfrak{t}] = \{0_L\}$, $[\mathfrak{t}, L_\alpha] \subseteq L_\alpha$, $[L_\alpha, L_\beta]$($\alpha, \beta \in \Psi$)의 원소의 합이다. [[root-space-decomposition|반단순 리 대수의 근 공간 분해]]의 (2)에 의해 $[L_\alpha, L_\beta]$는 $\alpha + \beta \in \Phi$이면 $L_{\alpha+\beta}$에, $\alpha + \beta = 0$이면 $\mathfrak{t}$에 포함되고, 그 밖에는 $\{0_L\}$이다. 조건에 의해 모두 $M_\Psi$에 포함된다.

*필요하다.* $\alpha, \beta \in \Psi$, $\alpha + \beta \in \Phi$라 하자. [[root-strings-in-a-semisimple-lie-algebra|반단순 리 대수의 근열]]의 (3)의 (i)에 의해 $L_{\alpha+\beta} = [L_\alpha, L_\beta] \subseteq M_\Psi$이다. $L$은 $\mathfrak{t}$와 근 공간들의 내부 직합이므로 $\alpha + \beta \in \Psi$이다.

**2.** $n = 2m + 1$이라 하고, $m + 1$번째 행과 열이 모두 $0$인 $L$의 행렬 전체를 $M$이라 하자. [[roots-of-orthogonal-and-symplectic|직교 리 대수와 심플렉틱 리 대수의 근계]]의 (2)의 표에서 $\Psi$의 근 벡터는 $F_{i,j}$, $F_{i,j^*}$, $F_{j^*,i}$($i, j \le m$)로 모두 $M$에 들고, $\mathfrak{t}$도 $M$에 든다. $\pm\varepsilon_i$의 근 벡터 $F_{i,m+1}$, $F_{m+1,i}$의 일차결합은 $m + 1$번째 행이나 열에 $0$이 아닌 성분을 가지므로 $M = M_\Psi$이다.

$M$의 행렬에서 $m + 1$번째 행과 열을 지우는 함수를 $\varphi$라 하자. 지운 자리가 모두 $0$이므로 $\varphi$는 단사이고 행렬의 곱을 보존하며, 따라서 괄호를 보존한다. $Q_{2m+1}^+$에서 $m + 1$번째 행과 열을 지우면 $Q_{2m}^+$이고 $Q_{2m+1}^+$의 그 행과 열에는 $(m + 1, m + 1)$ 성분 $1$만 있다. 그러므로 $m + 1$번째 행과 열이 $0$인 행렬 $A$에서 $A^TQ_{2m+1}^+ + Q_{2m+1}^+A = O$인 것은 정확히 $\varphi(A)^TQ_{2m}^+ + Q_{2m}^+\varphi(A) = O$일 때이다. 따라서 $\varphi$는 $M$에서 $\mathfrak{so}_{2m}(\mathbb{C})$로의 리 대수의 동형사상이다. $M$이 부분 리 대수라는 것도 여기서 나온다.

**3.** $\alpha = 2\varepsilon_i$이면 $h_\alpha = d_i$이므로(같은 항목의 (3)) $S_i = L_{2\varepsilon_i} + \operatorname{span}_{\mathbb{C}}(d_i) + L_{-2\varepsilon_i}$는 $\mathfrak{sl}_2(\mathbb{C})$와 동형인 부분 리 대수이다([[root-spaces-are-one-dimensional|근 공간은 1차원이다]]의 (4)의 (iii)). $d_1, \dots, d_m$이 $\mathfrak{t}$의 기저이므로 벡터공간 $M_\Psi$는 $S_1, \dots, S_m$의 내부 직합이다. $S_i$의 행렬은 $i$, $i^*$번째 행과 열 밖의 성분이 모두 $0$이므로, $i \ne j$이면 $S_i$의 행렬과 $S_j$의 행렬의 곱은 어느 순서로도 $O$이다. 따라서 $[S_i, S_j] = \{O\}$이고, $M_\Psi$는 부분 리 대수이며 [[direct-sum-of-lie-algebras|리 대수의 직합]]의 (6)에 의해 아이디얼 $S_1, \dots, S_m$의 직합이다.

**4.** $\mathfrak{so}_{2m+1}(\mathbb{C})$에서 $\varepsilon_1$과 $\varepsilon_2$는 짧은 근이고 $\varepsilon_1 + \varepsilon_2$는 긴 근이다. $\mathfrak{sp}_{2m}(\mathbb{C})$에서 $\varepsilon_1 - \varepsilon_2$와 $\varepsilon_1 + \varepsilon_2$는 짧은 근이고 합 $2\varepsilon_1$은 긴 근이다. 두 경우 모두 짧은 근 전체는 1의 조건을 어기므로 $M_\Psi$는 부분 리 대수가 아니다.
:::
