---
written_by: Claude
status: reviewed
added: 2026-12-29
---

:::exercise[벡터 하나가 정하는 밑]
$\mathbb{R}^3$에 표준내적을 주고 $e_1, e_2, e_3$을 표준기저라 하자. $\Phi$를 $\pm e_i \pm e_j$($1 \le i < j \le 3$, 부호는 따로 고른다) 전체의 집합이라 하자. 원소는 $12$개이다.

1. $\Phi$가 $\mathbb{R}^3$ 안의 근계임을 보여라.
2. $t = (2, -1, 5)$가 $\Phi$-정칙임을 확인하고 $\Phi^+(t)$와 밑 $\Delta(t)$를 구하라.
3. $\Delta(t)$에 관한 양근의 높이를 모두 구하고, $\rho$를 구하여 모든 단순근 $\alpha$에서 $n(\rho, \alpha) = 1$임을 확인하라.
4. $\Delta = \{e_1 - e_2,\ e_2 - e_3,\ e_2 + e_3\}$도 $\Phi$의 밑이다. $w(\Delta(t)) = \Delta$인 $w \in W(\Phi)$를 구하라.
:::

:::solution
**1.** $\Phi$는 유한집합이고 $0$을 원소로 갖지 않는다. $(e_1 + e_2) + (e_1 - e_2) = 2e_1$이고 다른 $e_i$도 이렇게 얻으므로 $\Phi$는 $\mathbb{R}^3$을 생성한다. 모든 원소의 길이의 제곱이 $2$이므로 $c\alpha \in \Phi$이면 $c^2 = 1$이다. 또 $\alpha, \beta \in \Phi$에서 $n(\beta, \alpha) = \langle \beta, \alpha \rangle$이고, 좌표가 정수이므로 이것은 정수이다.

반사를 보자. $i \ne j$일 때
$$
\begin{aligned}
s_{e_i - e_j}(x) &= x - (x_i - x_j)(e_i - e_j), \\
s_{e_i + e_j}(x) &= x - (x_i + x_j)(e_i + e_j)
\end{aligned}
$$
이다. 앞의 것은 $x$의 $i$번째와 $j$번째 좌표를 맞바꾸고, 뒤의 것은 두 좌표를 맞바꾸면서 둘의 부호를 바꾼다. 둘 다 $\Phi$를 $\Phi$로 보낸다. $s_{-\alpha} = s_\alpha$이므로 이것이 모든 반사이다. 따라서 [[root-system|근계]]의 조건 (i)–(iv)가 성립한다.

**2.** $t$와의 내적이 양수인 근과 그 값은 다음과 같다.

| 근 | $t$와의 내적 |
|---|---|
| $e_1 + e_2$ | $1$ |
| $e_1 - e_2$ | $3$ |
| $e_3 - e_1$ | $3$ |
| $e_3 + e_2$ | $4$ |
| $e_3 - e_2$ | $6$ |
| $e_3 + e_1$ | $7$ |

나머지 여섯 근은 이들의 부호를 바꾼 것이므로 내적이 음수이다. 내적이 $0$인 근이 없으므로 $t$는 $\Phi$-정칙이고 $\Phi^+(t)$는 표의 여섯 근이다. 여기서
$$
\begin{aligned}
e_3 + e_2 &= (e_3 - e_1) + (e_1 + e_2), \\
e_3 - e_2 &= (e_3 - e_1) + (e_1 - e_2), \\
e_3 + e_1 &= (e_3 - e_2) + (e_1 + e_2)
\end{aligned}
$$
는 두 양근의 합이다. $e_1 + e_2$, $e_1 - e_2$, $e_3 - e_1$이 두 양근의 합이라면 두 양근의 내적의 합이 차례로 $1$, $3$, $3$이어야 한다. 표에서 내적의 값은 $1$ 이상이고 $1$인 근은 하나, $2$인 근은 없으므로 그런 합은 없다. 따라서
$$
\Delta(t) = \{e_1 + e_2,\ e_1 - e_2,\ e_3 - e_1\}
$$
이고, 이것이 밑이라는 것은 [[base-of-a-root-system|근계의 밑]]의 (2)이다.

**3.** 2의 식에서 단순근 셋의 높이는 $1$, $e_3 + e_2$와 $e_3 - e_2$의 높이는 $2$, $e_3 + e_1$의 높이는 $3$이다. 여섯 양근을 더하면 $(2, 0, 4)$이므로
$$
\rho = (1, 0, 2)
$$
이다. $n(\rho, \alpha) = \langle \rho, \alpha \rangle$의 값은 $e_1 + e_2$에서 $1$, $e_1 - e_2$에서 $1$, $e_3 - e_1$에서 $2 - 1 = 1$이다.

**4.** $\Delta(t)$에서 $e_1 + e_2$와 $e_1 - e_2$는 직교하고, $e_3 - e_1$은 둘 모두와 직교하지 않는다. $\Delta$에서 이런 자리에 있는 것은 $e_1 - e_2$이다. 바일 군의 원소는 직교사상이므로 $w(e_3 - e_1) = e_1 - e_2$이어야 한다. 좌표를 섞는 사상
$$
\begin{gathered}
w(e_3) = e_1, \quad w(e_1) = e_2, \\
w(e_2) = e_3
\end{gathered}
$$
은
$$
\begin{aligned}
w(e_3 - e_1) &= e_1 - e_2, \\
w(e_1 - e_2) &= e_2 - e_3, \\
w(e_1 + e_2) &= e_2 + e_3
\end{aligned}
$$
를 만족하므로 $w(\Delta(t)) = \Delta$이다. 좌표를 섞는 사상은 두 좌표를 맞바꾸는 사상 $s_{e_i - e_j}$들의 곱이므로 $w \in W(\Phi)$이다. 실제로 $w = s_{e_1 - e_3}s_{e_1 - e_2}$이다. 오른쪽의 $s_{e_1 - e_2}$를 먼저 쓰면 $e_1, e_2, e_3$은 차례로 $e_2, e_1, e_3$이 되고, 이어서 $s_{e_1 - e_3}$을 쓰면 $e_2, e_3, e_1$이 된다.

$w(e_2) = -e_3$으로 바꾼 사상도 $\Delta(t)$를 $\Delta$로 보낸다. 그러나 [[weyl-group-acts-simply-transitively|바일 군의 길이와 단순 추이성]]의 (3)의 (ii)에 의해 그런 $W(\Phi)$의 원소는 하나뿐이므로, 이 사상은 $W(\Phi)$에 속하지 않는다.
:::

:::exercise[높이를 내적으로 재기와 반사의 길이]
$\Phi$가 유한차원 실내적공간 $E$ 안의 근계이고 $\Delta = \{\alpha_1, \dots, \alpha_\ell\}$이 그 밑이며 $\alpha_i$는 서로 다르다고 하자. 높이와 길이는 $\Delta$에 관한 것이다.

1. $\sigma = \dfrac{1}{2} \displaystyle\sum_{\gamma \in \Phi^+} \gamma^\vee$로 두면 모든 $\beta \in \Phi$에서 $\operatorname{ht}(\beta) = \langle \beta, \sigma \rangle$임을 보여라.
2. 모든 $\beta \in \Phi$에서 $\displaystyle\sum_{\gamma \in \Phi^+} n(\beta, \gamma) = 2\operatorname{ht}(\beta)$임을 보여라.
3. $\Phi$의 모든 근의 길이가 같다고 하자. $\beta \in \Phi^+$이면 $\operatorname{len}(s_\beta) = 2\operatorname{ht}(\beta) - 1$임을 보여라.
4. 길이가 두 가지이면 3이 거짓일 수 있음을 계수가 $2$인 근계에서 보여라.
:::

:::solution
**1.** [[base-of-a-root-system|근계의 밑]]의 (8)에 의해 $\Delta^\vee = \{\alpha_1^\vee, \dots, \alpha_\ell^\vee\}$는 쌍대 근계 $\Phi^\vee$의 밑이고, 이 밑에 관한 양근 전체는 $\gamma \in \Phi^+$에 대한 $\gamma^\vee$이다. $\gamma$를 $\gamma^\vee$로 보내는 함수는 전단사이므로 $\sigma$는 $\Phi^\vee$의 양근의 합의 절반이다. [[simple-reflections-and-height|단순근의 반사와 근의 높이]]의 (2)를 $\Phi^\vee$에 쓰면 모든 $i$에서 $n(\sigma, \alpha_i^\vee) = 1$이다. 한편 [[root-system|근계]]의 (7)의 (i)과 (ii)에 의해
$$
n(\sigma, \alpha_i^\vee) = \langle \sigma, (\alpha_i^\vee)^\vee \rangle = \langle \sigma, \alpha_i \rangle
$$
이다. 따라서 $\langle \alpha_i, \sigma \rangle = 1$이고, $\beta = k_1\alpha_1 + \cdots + k_\ell\alpha_\ell$이면 $\langle \beta, \sigma \rangle = k_1 + \cdots + k_\ell = \operatorname{ht}(\beta)$이다.

**2.** $n(\beta, \gamma) = \langle \beta, \gamma^\vee \rangle$이므로 왼쪽은 $\langle \beta, 2\sigma \rangle$이고, 1에 의해 $2\operatorname{ht}(\beta)$이다.

**3.** [[weyl-group-acts-simply-transitively|바일 군의 길이와 단순 추이성]]의 (2)의 (i)에 의해 $\operatorname{len}(s_\beta)$는
$$
A = \{\gamma \in \Phi^+ : s_\beta(\gamma) \in \Phi^-\}
$$
의 원소의 개수이다. $B = \Phi^+ - A$라 하자. $s_\beta(\beta) = -\beta$이므로 $\beta \in A$이다.

*$B$의 몫.* $\gamma \in B$이면 $s_\beta(\gamma) \in \Phi^+$이고 $s_\beta(s_\beta(\gamma)) = \gamma \in \Phi^+$이므로 $s_\beta(\gamma) \in B$이다. 곧 $s_\beta$는 $B$에서 $B$로의 전단사이다. $s_\beta$는 직교사상이므로
$$
\begin{aligned}
n(s_\beta(\gamma), \beta) &= n(\gamma, s_\beta(\beta)) \\
&= -n(\gamma, \beta)
\end{aligned}
$$
이다. 따라서 $\sum_{\gamma \in B} n(\gamma, \beta)$는 자기 자신의 부호를 바꾼 것과 같고, $0$이다.

*$A$의 몫.* $\gamma \in A$라 하자. $s_\beta(\gamma) = \gamma - n(\gamma, \beta)\beta$가 음근이다. $n(\gamma, \beta) \le 0$이면 이 벡터의 계수는 $\gamma$의 계수 이상이어서 음근일 수 없다. 그러므로 $n(\gamma, \beta) > 0$이다. $\gamma = \beta$이면 값은 $2$이다. $\gamma \ne \beta$이면, $\gamma \ne -\beta$이기도 하고 길이가 같으므로 [[two-roots-in-a-root-system|근계의 두 근]]의 (2)에 의해 값은 $1$이다. 따라서 $\sum_{\gamma \in A} n(\gamma, \beta) = |A| + 1$이다.

둘을 더하면 $\sum_{\gamma \in \Phi^+} n(\gamma, \beta) = |A| + 1$이다. 길이가 모두 같으므로 $n(\gamma, \beta) = n(\beta, \gamma)$이고, 2에 의해 왼쪽은 $2\operatorname{ht}(\beta)$이다. 따라서 $\operatorname{len}(s_\beta) = |A| = 2\operatorname{ht}(\beta) - 1$이다.

**4.** $\mathrm{B}_2$형 근계에서 밑을 $\{\alpha, \beta\}$, $\alpha$를 긴 근이라 하면 양근은 $\alpha$, $\beta$, $\alpha + \beta$, $\alpha + 2\beta$이다(바일 군의 길이와 단순 추이성의 (5)). $\operatorname{ht}(\alpha + 2\beta) = 3$이므로 3의 식대로라면 $s_{\alpha + 2\beta}$의 길이가 $5$이어야 하지만, 길이는 양근의 개수 $4$를 넘지 못한다.
:::

:::exercise[바일 군으로 옮기면 어느 쪽으로 가는가]
$\Phi$가 유한차원 실내적공간 $E$ 안의 근계이고 $\Delta = \{\alpha_1, \dots, \alpha_\ell\}$이 그 밑이며 $\alpha_i$는 서로 다르다고 하자. $t \in E$가 모든 $i$에서 $\langle t, \alpha_i \rangle \ge 0$이고 $w \in W(\Phi)$라 하자.

1. $t - w(t) = c_1\alpha_1 + \cdots + c_\ell\alpha_\ell$이고 모든 $c_i \ge 0$인 실수 $c_1, \dots, c_\ell$이 있음을 보여라.
2. 모든 $i$에서 $\langle w(t), \alpha_i \rangle \ge 0$이기도 하면 $w(t) = t$임을 보여라.
3. $I = \{\beta \in \Phi^+ : w^{-1}(\beta) \in \Phi^-\}$라 하자. $\rho - w(\rho)$는 $I$의 근 전체의 합이고 $|I| = \operatorname{len}(w)$임을 보여라.
:::

:::solution
**1.** $\operatorname{len}(w)$에 대한 귀납법을 쓴다. 길이가 $0$이면 $w = 1$이고 모든 $c_i = 0$으로 둔다.

$\operatorname{len}(w) \ge 1$이라 하자. 모든 $i$에서 $w(\alpha_i) \in \Phi^+$이면 양근의 상은 $0$ 이상인 정수 계수로 쓴 양근의 합이므로 음근이 아니고, [[weyl-group-acts-simply-transitively|바일 군의 길이와 단순 추이성]]의 (2)의 (i)에 의해 $\operatorname{len}(w) = 0$이 되어 모순이다. 그러므로 $w(\alpha_i) \in \Phi^-$인 $i$가 있다. $w' = ws_i$로 두면 같은 항목의 (2)의 (ii)에 의해 $\operatorname{len}(w') = \operatorname{len}(w) - 1$이고, $w'(\alpha_i) = w(-\alpha_i) = -w(\alpha_i) \in \Phi^+$이다. $w = w's_i$이므로
$$
\begin{aligned}
w(t) &= w'\bigl(t - n(t, \alpha_i)\alpha_i\bigr) \\
&= w'(t) - n(t, \alpha_i)\,w'(\alpha_i)
\end{aligned}
$$
이고, 따라서
$$
\begin{aligned}
t - w(t) &= \bigl(t - w'(t)\bigr) \\
&\quad + n(t, \alpha_i)\,w'(\alpha_i)
\end{aligned}
$$
이다. 첫째 항은 귀납 가정에 의해 단순근의 계수가 모두 $0$ 이상이다. 둘째 항에서 $n(t, \alpha_i) \ge 0$이고 $w'(\alpha_i)$는 양근이므로 이 항의 계수도 모두 $0$ 이상이다.

**2.** $t' = w(t)$라 하자. 1을 $t$와 $w$에 쓰면 $t - t'$의 계수는 모두 $0$ 이상이다. 가정에 의해 1을 $t'$과 $w^{-1}$에도 쓸 수 있고, $t' - w^{-1}(t') = t' - t$의 계수도 모두 $0$ 이상이다. 단순근은 일차독립이므로 두 벡터의 계수는 서로 부호만 다르고, 따라서 모두 $0$이다. 곧 $w(t) = t$이다.

**3.** $w$는 $\Phi$의 원소를 $\Phi$의 원소로 보내는 전단사이므로 $2w(\rho)$는 집합 $w(\Phi^+)$의 원소 전체의 합이다. $\beta \in \Phi$가 $w(\Phi^+)$에 드는 것은 정확히 $w^{-1}(\beta) \in \Phi^+$일 때이다. 따라서 $w(\Phi^+)$의 원소 가운데 양근은 $\Phi^+ - I$의 원소이다. 음근 $-\gamma$($\gamma \in \Phi^+$)가 $w(\Phi^+)$에 드는 것은 $w^{-1}(\gamma) \in \Phi^-$일 때, 곧 $\gamma \in I$일 때이다. $I$의 원소의 합을 $\kappa$라 하면
$$
2w(\rho) = (2\rho - \kappa) - \kappa
$$
이므로 $\rho - w(\rho) = \kappa$이다.

$|I|$는 $w^{-1}$이 음근으로 보내는 양근의 개수이므로 바일 군의 길이와 단순 추이성의 (2)의 (i)과 (iii)에 의해 $\operatorname{len}(w^{-1}) = \operatorname{len}(w)$이다. 예를 들어 $w = s_i$이면 $I = \{\alpha_i\}$이고, 식은 $s_i(\rho) = \rho - \alpha_i$가 된다.
:::

:::exercise[모든 벡터의 부호를 바꾸는 사상은 바일 군에 있는가]
$\Phi$가 $\ell$차원 실내적공간 $E$ 안의 근계라 하자. $-i_E$는 $v$를 $-v$로 보내는 사상이다.

1. 둘씩 서로 직교하는 근 $\beta_1, \dots, \beta_\ell \in \Phi$가 있으면 $-i_E \in W(\Phi)$이고, 어느 밑에 관해서도 가장 긴 원소는 $-i_E$임을 보여라.
2. $n \ge 2$이고 $\Phi_n$이 $\mathbb{R}^n$의 벡터 $\pm e_i \pm e_j$($1 \le i < j \le n$, 부호는 따로 고른다) 전체의 집합이라 하자. 이것이 $\mathbb{R}^n$ 안의 근계라는 것은 인정한다. $n = 4$일 때 $-i_E \in W(\Phi_4)$임을 보여라.
3. $n = 3$일 때 $-i_E \notin W(\Phi_3)$임을 보여라. $\Phi_3$에는 둘씩 직교하는 근이 많아야 몇 개 있는가?
:::

:::solution
**1.** $w = s_{\beta_1}s_{\beta_2} \cdots s_{\beta_\ell}$로 두자. $j \ne k$이면 $\beta_k \perp \beta_j$이므로 $s_{\beta_j}(\beta_k) = \beta_k$이고, $s_{\beta_k}(\beta_k) = -\beta_k$이다([[root-system|근계]]의 (1)의 (i), (ii)). 따라서 모든 $k$에서 $w(\beta_k) = -\beta_k$이다. 영벡터가 아니고 둘씩 직교하는 $\ell$개의 벡터는 일차독립이므로 $\beta_1, \dots, \beta_\ell$은 $E$의 기저이고, $w = -i_E$이다.

$\Delta$가 $\Phi$의 밑이면 $w(\Delta) = -\Delta$이다. [[weyl-group-acts-simply-transitively|바일 군의 길이와 단순 추이성]]의 (4)에 의해 이런 $W(\Phi)$의 원소는 가장 긴 원소 하나뿐이다.

**2.** $e_1 - e_2$, $e_1 + e_2$, $e_3 - e_4$, $e_3 + e_4$는 $\Phi_4$의 근 네 개이고 둘씩 직교한다. $\dim \mathbb{R}^4 = 4$이므로 1을 쓸 수 있다.

**3.** 근의 반사를 계산하면 $s_{e_i - e_j}$는 $e_i$와 $e_j$를 맞바꾸고 나머지 $e_k$를 그대로 둔다. $s_{e_i + e_j}$는 $e_i$를 $-e_j$로, $e_j$를 $-e_i$로 보내고 나머지를 그대로 둔다. $W(\Phi_3)$의 원소는 이런 반사의 곱이므로, 모두 어떤 $\sigma \in S_3$과 부호 $\eta_1, \eta_2, \eta_3 \in \{1, -1\}$에 대하여 $e_i$를 $\eta_i e_{\sigma(i)}$로 보내는($1 \le i \le 3$) 사상이다. 반사 하나를 더 곱하면 부호는 바뀌지 않거나 두 개가 바뀐다. 따라서 $\eta_1\eta_2\eta_3 = 1$이다. $-i_E$에서는 $\eta_1\eta_2\eta_3 = (-1)^3 = -1$이므로 $-i_E \notin W(\Phi_3)$이다.

둘씩 직교하는 근이 세 개 있으면 1에 의해 $-i_E \in W(\Phi_3)$이 되어 모순이다. $e_1 - e_2$와 $e_1 + e_2$는 직교하므로 많아야 두 개이고, 두 개는 실제로 있다. 4개 이상은 차원 때문에 처음부터 없다.
:::

:::exercise[긴 근만, 짧은 근만 모으면]
$\Phi$가 유한차원 실내적공간 $E$ 안의 기약 근계이고 근의 길이가 두 가지라 하자. 긴 근 전체를 $\Phi_{\mathrm{l}}$, 짧은 근 전체를 $\Phi_{\mathrm{s}}$라 하자.

1. $\Phi_{\mathrm{l}}$과 $\Phi_{\mathrm{s}}$는 모두 $E$ 안의 근계임을 보여라. 특히 계수는 $\Phi$의 계수와 같다.
2. $\alpha, \beta \in \Phi_{\mathrm{l}}$이고 $\alpha + \beta \in \Phi$이면 $\alpha + \beta \in \Phi_{\mathrm{l}}$임을 보여라.
3. 짧은 근에 대해서는 2와 같은 말이 언제나 거짓임을 보여라. 곧 $\beta, \gamma \in \Phi_{\mathrm{s}}$이고 $\beta + \gamma \in \Phi_{\mathrm{l}}$인 $\beta$, $\gamma$가 있음을 보여라.
:::

:::solution
긴 근의 길이의 제곱을 $a$, 짧은 근의 길이의 제곱을 $b$라 하자. $a > b$이다.

**1.** $\Psi$가 $\Phi_{\mathrm{l}}$이거나 $\Phi_{\mathrm{s}}$라 하자. 반사는 길이를 보존하고 $\Phi$를 $\Phi$로 보내므로, $\alpha, \beta \in \Psi$이면 $s_\alpha(\beta) \in \Psi$이다. [[root-system|근계]]의 (5)에 의해 $\Psi$는 $M = \operatorname{span} \Psi$ 안의 근계이다. $w \in W(\Phi)$도 직교사상이고 $w(\Phi) = \Phi$이므로 $w(\Psi) \subseteq \Psi$이고, 따라서 $w(M) \subseteq M$이다. $\Psi \ne \emptyset$이므로 $M \ne \{0_E\}$이고, [[irreducible-root-system|기약 근계와 가장 높은 근]]의 (3)의 (i)에 의해 $M = E$이다.

**2.** $\alpha + \beta$가 근이므로 $\beta \ne -\alpha$이고, $2\alpha$는 근이 아니므로 $\beta \ne \alpha$이다. $\alpha$와 $\beta$의 길이가 같으므로 [[two-roots-in-a-root-system|근계의 두 근]]의 (2)에 의해 $n = n(\alpha, \beta)$는 $-1$, $0$, $1$ 가운데 하나이다. $2\langle \alpha, \beta \rangle = na$이므로
$$
\langle \alpha + \beta, \alpha + \beta \rangle = (2 + n)a
$$
이다. 이 값은 근의 길이의 제곱이므로 $a$ 이하이다. 따라서 $n = -1$이고 값은 $a$이다. 곧 $\alpha + \beta$는 긴 근이다.

**3.** 긴 근 $\alpha$와 짧은 근 $\beta$를 하나씩 잡자. 기약 근계와 가장 높은 근의 (3)의 (iii)에 의해 $\langle w(\alpha), \beta \rangle \ne 0$인 $w \in W(\Phi)$가 있다. $w(\alpha)$도 긴 근이므로 $\alpha$를 $w(\alpha)$로 바꾸고, 필요하면 $\beta$를 $-\beta$로 바꾸어 $\langle \alpha, \beta \rangle > 0$이라 해도 된다. 길이가 다르므로 $\beta \ne \pm\alpha$이다. 근계의 두 근의 (3)에 의해 $\gamma = \alpha - \beta \in \Phi$이고, (1)과 (2)에 의해 $n(\beta, \alpha) = 1$, 곧 $2\langle \alpha, \beta \rangle = a$이다. 따라서
$$
\begin{aligned}
\langle \gamma, \gamma \rangle &= a - 2\langle \alpha, \beta \rangle + b \\
&= b
\end{aligned}
$$
이므로 $\gamma$는 짧은 근이다. $\beta + \gamma = \alpha$는 긴 근이다.
:::
