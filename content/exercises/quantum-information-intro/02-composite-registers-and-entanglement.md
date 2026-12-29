---
written_by: Claude
status: reviewed
sources:
  - ref: de-wolf-quantum-computing
    loc: "Section 16.6, Figure 16.3, 140–141쪽 — 문제 '맞바꿈 사상으로 두 상태벡터 견주기'의 1과 같은 계산(두 상태벡터를 맞바꾸는 작용소로 재면 한 결과의 확률이 내적의 절댓값의 제곱으로 정해진다). 강의록은 큐비트 하나를 더 붙인 회로로 재고, 문제는 맞바꿈 사상을 관측량으로 잰다"
  - ref: de-wolf-quantum-computing
    loc: "Chapter 17, Exercise 2, 151쪽 — 문제 '두 자리의 합으로 벨 상태벡터 가려내기'의 2와 같은 발상(벨 상태벡터 하나의 두 큐비트에서 𝖷 를 각각 재면 두 결과가 언제나 같다). 문제는 네 벨 상태벡터에서 𝖹 와 𝖷 의 두 결과의 합을 구한다"
added: 2026-12-29
---

:::exercise[작은 쪽에서 시작하는 슈미트 분해]
$X = \{1, 2, 3\}$, $Y = \mathbb{Z}_2$이고
$$
\begin{aligned}
\psi = \tfrac{1}{3\sqrt{10}}\bigl(&4e_{(1,0)} + 5e_{(2,0)} + 3ie_{(2,1)} \\
&+ 2e_{(3,0)} + 6ie_{(3,1)}\bigr)
\end{aligned}
$$
이라 하자.

1. $\Psi = \operatorname{Op}(\psi)$일 때 $\Psi^T\overline{\Psi}$의 고윳값을 구하고, 이것으로 $\psi$의 슈미트 분해를 하나 구하라.
2. $\psi$에서 $Y$를 1의 정규직교 기저 $b_1$, $b_2$로 잴 때 두 결과의 확률과 측정 뒤 상태벡터를 구하라.
:::

:::solution
**1.** $16 + 25 + 9 + 4 + 36 = 90$이므로 $\psi$는 상태벡터이다. $\Psi\Psi^*$는 $3$행 $3$열이지만 $\Psi^T\overline{\Psi}$는 $2$행 $2$열이다. [[schmidt-decomposition|슈미트 분해]]의 (5)에 의해 그 $(y', y)$ 성분은 $\sum_{x \in X} \psi(x, y')\,\overline{\psi(x, y)}$이다. 두 대각성분은 $\tfrac{45}{90}$이고, $(1, 0)$ 성분은 $\tfrac{1}{90}(3i \cdot 5 + 6i \cdot 2) = \tfrac{27i}{90}$이다. $(0, 1)$ 성분은 그 켤레이다. 곧
$$
\Psi^T\overline{\Psi} : \frac{1}{10}\begin{pmatrix} 5 & -3i \\ 3i & 5 \end{pmatrix}
$$
이다. $b_1 = \tfrac{1}{\sqrt{2}}(e_0 + ie_1)$, $b_2 = \tfrac{1}{\sqrt{2}}(e_0 - ie_1)$로 두면 둘은 정규직교이고, 행렬을 곱하면
$$
\begin{aligned}
\Psi^T\overline{\Psi}\,b_1 &= \tfrac{4}{5}b_1, \\
\Psi^T\overline{\Psi}\,b_2 &= \tfrac{1}{5}b_2
\end{aligned}
$$
이다. 고윳값은 $\tfrac{4}{5}$와 $\tfrac{1}{5}$이고, $\operatorname{rank} \Psi = 2$이다. 슈미트 분해의 (5)의 마지막 문장에 의해 $a_k = \lambda_k^{-1/2}\,\Psi\,\overline{b_k}$로 둔다. $\Psi$의 행렬의 세 행은 $\tfrac{1}{3\sqrt{10}}$을 빼고 $(4, 0)$, $(5, 3i)$, $(2, 6i)$이고, $\overline{b_1} = b_2$, $\overline{b_2} = b_1$이므로
$$
\begin{aligned}
a_1 &= \tfrac{\sqrt{5}}{2} \cdot \tfrac{1}{3\sqrt{20}}(4e_1 + 8e_2 + 8e_3) \\
&= \tfrac{1}{3}(e_1 + 2e_2 + 2e_3), \\
a_2 &= \sqrt{5} \cdot \tfrac{1}{3\sqrt{20}}(4e_1 + 2e_2 - 4e_3) \\
&= \tfrac{1}{3}(2e_1 + e_2 - 2e_3)
\end{aligned}
$$
이다. 따라서
$$
\psi = \tfrac{2}{\sqrt{5}}\,a_1 \otimes b_1 + \tfrac{1}{\sqrt{5}}\,a_2 \otimes b_2
$$
이다.

**2.** $Q_k = b_kb_k^*$이면 $(\mathsf{I} \otimes Q_k)\psi = s_k\,a_k \otimes b_k$이다($s_1 = \tfrac{2}{\sqrt{5}}$, $s_2 = \tfrac{1}{\sqrt{5}}$). $a_k$와 $b_k$는 단위벡터이므로 [[joint-register|합친 레지스터와 텐서곱]]의 (1)의 (iii)에 의해 노름은 $s_k$이다. 두 결과의 확률은 $\tfrac{4}{5}$와 $\tfrac{1}{5}$이고, 측정 뒤 상태벡터는 $a_1 \otimes b_1$과 $a_2 \otimes b_2$이다.
:::

:::exercise[위상 하나로 정해지는 얽힘]
$c$가 $|c| = 1$인 복소수이고 $\psi_c = \tfrac{1}{2}(e_{00} + e_{01} + e_{10} + c\,e_{11})$이라 하자.

1. 네 자리의 기준 측정의 확률은 $c$와 상관없이 $\tfrac{1}{4}$씩임을 확인하고, $\psi_c$가 얽힌 상태벡터인 $c$를 모두 구하라.
2. $\psi_c$의 슈미트 계수를 $|1 + c|$로 나타내어라.
3. $\psi_c = (U \otimes V)\beta_{00}$인 큐비트의 유니터리 사상 $U$, $V$가 있는 $c$를 모두 구하고, 그때 $U$, $V$를 하나 찾아라.
:::

:::solution
**1.** 네 성분의 절댓값은 모두 $\tfrac{1}{2}$이므로 확률은 $\tfrac{1}{4}$씩이다. [[entangled-state-vector|곱 상태벡터와 얽힌 상태벡터]]의 (1)의 (마)에서 $x = x'$이거나 $y = y'$인 식은 언제나 성립하고, 나머지 식은 모두
$$
\psi_c(0, 0)\,\psi_c(1, 1) = \psi_c(0, 1)\,\psi_c(1, 0)
$$
과 같다. 이것은 $\tfrac{c}{4} = \tfrac{1}{4}$이므로, $\psi_c$가 얽힌 것은 정확히 $c \ne 1$일 때이다.

**2.** $\Psi = \operatorname{Op}(\psi_c)$이면
$$
\Psi\Psi^* : \frac{1}{4}\begin{pmatrix} 2 & 1 + \overline{c} \\ 1 + c & 2 \end{pmatrix}
$$
이다. $c = -1$이면 $\Psi\Psi^* = \tfrac{1}{2}\mathsf{I}$이다. $c \ne -1$이면 $\zeta = |1 + c|^{-1}(1 + c)$로 두자. $|\zeta| = 1$이고 $1 + c = |1 + c|\,\zeta$, $(1 + \overline{c})\,\zeta = |1 + c|$이므로
$$
\begin{aligned}
&\Psi\Psi^*(e_0 \pm \zeta e_1) \\
&\quad = \tfrac{1}{4}(2 \pm |1 + c|)(e_0 \pm \zeta e_1)
\end{aligned}
$$
이다(복부호는 같은 순서). 두 벡터는 직교하므로 고윳값은 $\tfrac{1}{4}(2 + |1 + c|)$와 $\tfrac{1}{4}(2 - |1 + c|)$이고, 이 식은 $c = -1$일 때도 맞는다. [[schmidt-decomposition|슈미트 분해]]의 (2)에 의해 슈미트 계수는 양의 고윳값의 제곱근이다. $|1 + c| = 2$인 것은 $c = 1$일 때뿐이므로, $c \ne 1$이면 슈미트 계수는
$$
\tfrac{1}{2}\sqrt{2 + |1 + c|},\quad \tfrac{1}{2}\sqrt{2 - |1 + c|}
$$
두 개이고, $c = 1$이면 $1$ 하나이다.

**3.** [[bell-basis|벨 상태벡터]]의 (3)에 의해 $\beta_{00}$의 슈미트 계수는 $\tfrac{1}{\sqrt{2}}, \tfrac{1}{\sqrt{2}}$이다. 곱 상태벡터와 얽힌 상태벡터의 (3)의 (ii)에 의해 그런 $U$, $V$가 있는 것은 정확히 $\psi_c$의 슈미트 계수도 그럴 때이고, 2에 의해 이것은 $|1 + c| = 0$, 곧 $c = -1$일 때이다. 이때 $U = \mathsf{I}$, $V = \mathsf{H}$로 두면
$$
\begin{aligned}
(\mathsf{I} \otimes \mathsf{H})\beta_{00} = \tfrac{1}{2}\bigl(&e_0 \otimes (e_0 + e_1) \\
&+ e_1 \otimes (e_0 - e_1)\bigr)
\end{aligned}
$$
이고, 이것은 $\psi_{-1}$이다.
:::

:::exercise[두 자리의 합으로 벨 상태벡터 가려내기]
$a, b \in \mathbb{Z}_2$라 하자.

1. $(\mathsf{Z} \otimes \mathsf{Z})\beta_{ab} = (-1)^a\beta_{ab}$이고 $(\mathsf{X} \otimes \mathsf{X})\beta_{ab} = (-1)^b\beta_{ab}$임을 보여라.
2. $\beta_{ab}$의 두 큐비트를 각각 기준 측정으로 재어 $x$, $y$가 나오면 확률 $1$로 $x + y = a$임을 보여라. 두 큐비트에 각각 $\mathsf{H}$를 쓴 다음 기준 측정으로 재어 $x$, $y$가 나오면 확률 $1$로 $x + y = b$임을 보여라.
3. $\psi$가 두 큐비트의 상태벡터이고 $(\mathsf{Z} \otimes \mathsf{Z})\psi = (-1)^a\psi$, $(\mathsf{X} \otimes \mathsf{X})\psi = (-1)^b\psi$이면 $\psi$와 $\beta_{ab}$는 전역 위상만 다름을 보여라. 첫째 조건만으로는 모자란다는 것도 보여라.
:::

:::solution
**1.** [[bell-basis|벨 상태벡터]]의 (2)에 의해 $\beta_{ab} = \tfrac{1}{\sqrt{2}}(e_{(a, 0)} + (-1)^be_{(a + 1, 1)})$이다. $\mathsf{Z}e_x = (-1)^xe_x$이므로
$$
(\mathsf{Z} \otimes \mathsf{Z})e_{(x, y)} = (-1)^{x + y}e_{(x, y)}
$$
이다. $\beta_{ab}$에 나타나는 두 자리에서 두 값의 합은 $a + 0 = a$와 $(a + 1) + 1 = a$이므로 첫 식이 성립한다. $\mathsf{X}e_x = e_{x + 1}$이므로 $\mathsf{X} \otimes \mathsf{X}$는 $e_{(a, 0)}$과 $e_{(a + 1, 1)}$을 서로 바꾼다. 따라서
$$
\begin{aligned}
&(\mathsf{X} \otimes \mathsf{X})\beta_{ab} \\
&\quad = \tfrac{1}{\sqrt{2}}\bigl(e_{(a + 1, 1)} + (-1)^be_{(a, 0)}\bigr) \\
&\quad = (-1)^b\beta_{ab}
\end{aligned}
$$
이다.

**2.** 두 큐비트의 상태벡터 $\varphi$가 $(\mathsf{Z} \otimes \mathsf{Z})\varphi = (-1)^s\varphi$($s \in \mathbb{Z}_2$)를 만족하면, $(x, y)$에서의 값을 견주어 $(-1)^{x + y}\varphi(x, y) = (-1)^s\varphi(x, y)$이다. 그러므로 $x + y \ne s$이면 $\varphi(x, y) = 0$이고, 기준 측정에서 확률 $1$로 $x + y = s$이다. $\varphi = \beta_{ab}$이면 1에 의해 $s = a$이다.

$\varphi = (\mathsf{H} \otimes \mathsf{H})\beta_{ab}$라 하자. [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]]의 (1)과 (3)에 의해 $\mathsf{Z}\mathsf{H} = \mathsf{H}\mathsf{H}\mathsf{Z}\mathsf{H} = \mathsf{H}\mathsf{X}$이므로
$$
\begin{aligned}
(\mathsf{Z} \otimes \mathsf{Z})\varphi &= (\mathsf{H} \otimes \mathsf{H})(\mathsf{X} \otimes \mathsf{X})\beta_{ab} \\
&= (-1)^b\varphi
\end{aligned}
$$
이다. 위의 사실을 $s = b$로 쓴다.

**3.** 벨 상태벡터의 (3)에 의해 $\psi = \sum_{k, l \in \mathbb{Z}_2} c_{kl}\beta_{kl}$인 복소수 $c_{kl}$이 하나로 정해진다. 1에 의해
$$
(\mathsf{Z} \otimes \mathsf{Z})\psi = \sum_{k, l \in \mathbb{Z}_2} (-1)^kc_{kl}\beta_{kl}
$$
이고 이것이 $(-1)^a\psi$이므로 $k \ne a$이면 $c_{kl} = 0$이다. 같은 방법으로 둘째 조건에서 $l \ne b$이면 $c_{kl} = 0$이다. 따라서 $\psi = c_{ab}\beta_{ab}$이고, [[quantum-state-vector|상태벡터와 전역 위상]]의 (3)의 (ii)에 의해 둘은 전역 위상만 다르다.

$a = 0$에서 첫째 조건만 보면 $e_{00}$도 이것을 만족한다. $e_{00}$은 곱 상태벡터이므로 얽힌 상태벡터인 $\beta_{00}$이나 $\beta_{01}$과 전역 위상만 다를 수 없다.
:::

:::exercise[맞바꿈 사상으로 두 상태벡터 견주기]
$X$가 레지스터이고 $U_\sigma$가 $\mathbb{C}^{X \times X}$의 맞바꿈 사상이라 하자. $P = \tfrac{1}{2}(\mathsf{I} + U_\sigma)$, $Q = \tfrac{1}{2}(\mathsf{I} - U_\sigma)$로 둔다.

1. $(P, Q)$는 $X \times X$의 사영 측정이고, $u$, $v$가 $X$의 상태벡터일 때 $u \otimes v$를 이것으로 재면 $Q$ 쪽 결과의 확률은 $\tfrac{1}{2}(1 - |\langle u, v \rangle|^2)$임을 보여라.
2. $X = \mathbb{Z}_2$이면 $Q = \beta_{11}\beta_{11}^*$임을 보여라. 이것으로 큐비트의 상태벡터 $u$, $v$에서 $|\langle u \otimes v, \beta_{11} \rangle|$를 $|\langle u, v \rangle|$로 나타내어라.
:::

:::solution
**1.** [[joint-register|합친 레지스터와 텐서곱]]의 (6)의 (i)에 의해 $U_\sigma^* = U_\sigma$이고 $U_\sigma U_\sigma = \mathsf{I}$이므로 $U_\sigma$는 $\pm 1$ 관측량이다. [[observable-and-expectation|관측량과 기댓값]]의 (3)의 (ii)에 의해 $(P, Q)$는 사영 측정이고, 상태벡터 $\psi$에서 $Q$ 쪽 결과의 확률은 $\tfrac{1}{2}(1 - \langle U_\sigma\psi, \psi \rangle)$이다. $\psi = u \otimes v$이면 합친 레지스터와 텐서곱의 (6)의 (i)과 (1)의 (iii)에 의해
$$
\begin{aligned}
\langle U_\sigma\psi, \psi \rangle &= \langle v \otimes u, u \otimes v \rangle \\
&= \langle v, u \rangle\,\langle u, v \rangle \\
&= |\langle u, v \rangle|^2
\end{aligned}
$$
이다.

**2.** $\psi \in \operatorname{Ran} Q$인 것은 정확히 $Q\psi = \psi$, 곧 $U_\sigma\psi = -\psi$일 때이고, 이것은 모든 $x, y \in \mathbb{Z}_2$에서 $\psi(y, x) = -\psi(x, y)$라는 말이다. $x = y$에서 $\psi(0, 0) = \psi(1, 1) = 0$을 얻고, 나머지는 $\psi(0, 1) = -\psi(1, 0)$이다. 따라서 $\operatorname{Ran} Q$는 $e_{10} - e_{01}$의 스칼라배 전체이고, $\beta_{11} = \tfrac{1}{\sqrt{2}}(e_{10} - e_{01})$ 하나가 그 정규직교 기저이다. [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]]의 (5)의 (ii)에 의해 $Q = \beta_{11}\beta_{11}^*$이다.

그러므로 $Q(u \otimes v) = \langle u \otimes v, \beta_{11} \rangle\, \beta_{11}$의 노름의 제곱이 1의 확률이고
$$
|\langle u \otimes v, \beta_{11} \rangle| = \sqrt{\tfrac{1}{2}\bigl(1 - |\langle u, v \rangle|^2\bigr)}
$$
이다. $u$와 $v$가 전역 위상만 다르면 $0$이고, 직교하면 가장 큰 값 $\tfrac{1}{\sqrt{2}}$이다.
:::

:::exercise[가장 가까운 곱 상태벡터]
$\psi$가 $X \times Y$의 상태벡터이고 $s_1 \ge \cdots \ge s_r$이 그 슈미트 계수라 하자.

1. $u$가 $X$의, $v$가 $Y$의 상태벡터이면 $|\langle \psi, u \otimes v \rangle| \le s_1$이고, 등호가 성립하는 $u$, $v$가 있음을 보여라.
2. $u$, $v$가 상태벡터 전체를 움직일 때 $\lVert \psi - u \otimes v \rVert$의 가장 작은 값은 $\sqrt{2 - 2s_1}$임을 보여라. $\psi$가 벨 상태벡터이면 얼마인가?
:::

:::solution
**1.** $\psi = \sum_{k=1}^{r} s_k\,a_k \otimes b_k$를 [[schmidt-decomposition|슈미트 분해]]라 하자. [[joint-register|합친 레지스터와 텐서곱]]의 (1)의 (iii)에 의해
$$
\begin{aligned}
&|\langle \psi, u \otimes v \rangle| \\
&\quad = \Bigl|\sum_{k=1}^{r} s_k\langle a_k, u \rangle\langle b_k, v \rangle\Bigr| \\
&\quad \le s_1\sum_{k=1}^{r} |\langle a_k, u \rangle|\,|\langle b_k, v \rangle|
\end{aligned}
$$
이다. 마지막 합은 [[complex-cauchy-schwarz-inequality|복소 내적공간의 코시–슈바르츠 부등식]]의 (4)에 의해
$$
\begin{aligned}
&\Bigl(\sum_{k=1}^{r} |\langle u, a_k \rangle|^2\Bigr)^{1/2} \\
&\quad \cdot \Bigl(\sum_{k=1}^{r} |\langle v, b_k \rangle|^2\Bigr)^{1/2}
\end{aligned}
$$
이하이다. $P = \sum_{k=1}^{r} a_ka_k^*$는 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]]의 (5)의 (ii)에 의해 직교사영이고, 같은 (5)의 (iv)에 의해
$$
\sum_{k=1}^{r} |\langle u, a_k \rangle|^2 = \langle Pu, u \rangle \le \lVert u \rVert^2 = 1
$$
이다. $v$와 $b_k$에서도 같으므로 $|\langle \psi, u \otimes v \rangle| \le s_1$이다. $u = a_1$, $v = b_1$이면 $\langle a_k, a_1 \rangle$은 $k = 1$일 때만 $0$이 아니므로 $\langle \psi, a_1 \otimes b_1 \rangle = s_1$이다.

**2.** $\psi$와 $u \otimes v$는 모두 단위벡터이므로 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]]의 (5)에 의해
$$
\begin{aligned}
\lVert \psi - u \otimes v \rVert^2 &= 2 - 2\operatorname{Re}\langle \psi, u \otimes v \rangle \\
&\ge 2 - 2|\langle \psi, u \otimes v \rangle| \\
&\ge 2 - 2s_1
\end{aligned}
$$
이다. $u = a_1$, $v = b_1$이면 내적이 양수 $s_1$이므로 등호가 모두 성립한다. 벨 상태벡터에서는 [[bell-basis|벨 상태벡터]]의 (3)에 의해 $s_1 = \tfrac{1}{\sqrt{2}}$이므로 가장 작은 값은 $\sqrt{2 - \sqrt{2}}$이다.
:::

:::exercise[세 레지스터에서는 없을 수 있는 분해]
세 큐비트의 상태벡터 $\psi = \tfrac{1}{\sqrt{3}}(e_{001} + e_{010} + e_{100})$을 다음 꼴로 쓸 수 없음을 보여라.
$$
\psi = \sum_{k=1}^{r} s_k\,a_k \otimes b_k \otimes c_k
$$
여기서 $s_1, \dots, s_r$은 양수이고, $a_1, \dots, a_r$과 $b_1, \dots, b_r$과 $c_1, \dots, c_r$은 저마다 $\mathbb{C}^{\mathbb{Z}_2}$의 정규직교 열이다.
:::

:::solution
이렇게 쓰였다고 하자. 번호를 바꾸어 $s_1 \ge \cdots \ge s_r$이라 해도 된다. 세 큐비트를 첫째와 나머지 둘로 나누어 $\mathbb{Z}_2 \times (\mathbb{Z}_2 \times \mathbb{Z}_2)$로 보자. [[joint-register|합친 레지스터와 텐서곱]]의 (1)의 (iii)에 의해
$$
\langle b_k \otimes c_k, b_l \otimes c_l \rangle = \langle b_k, b_l \rangle\,\langle c_k, c_l \rangle
$$
이므로 $b_1 \otimes c_1, \dots, b_r \otimes c_r$은 정규직교 열이다. 따라서 위의 식은 $\psi$의 이 나눔에 관한 [[schmidt-decomposition|슈미트 분해]]이다.

한편
$$
\psi = \tfrac{\sqrt{2}}{\sqrt{3}}\,e_0 \otimes \beta_{10} + \tfrac{1}{\sqrt{3}}\,e_1 \otimes e_{00}
$$
이다. [[bell-basis|벨 상태벡터]]의 (2)에 의해 $\beta_{10} = \tfrac{1}{\sqrt{2}}(e_{10} + e_{01})$이기 때문이다. $\beta_{10}$과 $e_{00}$은 직교하므로 이것도 슈미트 분해이다. 슈미트 분해의 (2)에 의해 $r = 2$, $s_1^2 = \tfrac{2}{3}$, $s_2^2 = \tfrac{1}{3}$이고, $\Psi = \operatorname{Op}(\psi)$에 대하여 $\Psi\Psi^* = \tfrac{2}{3}e_0e_0^* + \tfrac{1}{3}e_1e_1^*$이다.

슈미트 분해의 (4)의 마지막 문장에 의해 $a_1$은 $\Psi\Psi^*$의 고윳값 $\tfrac{2}{3}$에 속하는 고유벡터이고, 그 고유공간은 $e_0$의 스칼라배 전체이다. $a_1$은 단위벡터이므로 $a_1 = ce_0$이고 $|c| = 1$이다. 마찬가지로 $a_2$는 $e_1$의 스칼라배이다. 두 식에서 첫째 큐비트가 $e_0$인 부분을 견주면, 합친 레지스터와 텐서곱의 (1)의 (ii)에 의해
$$
s_1c\,b_1 \otimes c_1 = \tfrac{\sqrt{2}}{\sqrt{3}}\,\beta_{10}
$$
이다. 곧 $\beta_{10} = (cb_1) \otimes c_1$은 곱 상태벡터이다. 그런데 벨 상태벡터의 (3)에 의해 $\beta_{10}$은 얽힌 상태벡터이므로 모순이다.
:::

:::exercise[한쪽에서 한 일을 다른 쪽에서 되돌리기]
$X$가 레지스터이고 $\psi$가 $X \times X$의 상태벡터라 하자. 다음 둘이 서로 같음을 보여라.

- (가) 모든 유니터리 사상 $U \in L(\mathbb{C}^X, \mathbb{C}^X)$에 대하여 $(U \otimes V)\psi = \psi$인 유니터리 사상 $V \in L(\mathbb{C}^X, \mathbb{C}^X)$가 있다.
- (나) $\psi$의 슈미트 계수는 $|X|$개이고 모두 $|X|^{-1/2}$이다.
:::

:::solution
**(나)이면 (가)이다.** $\omega_X = |X|^{-1/2}\sum_{x \in X} e_x \otimes e_x$는 그 자체로 슈미트 분해이고 계수가 (나)와 같다. [[entangled-state-vector|곱 상태벡터와 얽힌 상태벡터]]의 (3)의 (ii)에 의해 $\psi = (A \otimes B)\omega_X$인 유니터리 사상 $A, B \in L(\mathbb{C}^X, \mathbb{C}^X)$가 있다. $U$가 유니터리 사상이라 하고
$$
\begin{aligned}
U' &= A^*UA, & V &= B\,\overline{U'}\,B^*
\end{aligned}
$$
로 두자. $\overline{U'}$은 [[vector-operator-correspondence|벡터와 작용소의 대응]]의 (1)의 (v)에 의해 유니터리 사상이고, 따라서 $V$도 유니터리 사상이다. $UA = AU'$이고 $VB = B\,\overline{U'}$이므로
$$
\begin{aligned}
(U \otimes V)\psi &= (UA \otimes VB)\,\omega_X \\
&= (A \otimes B)(U' \otimes \overline{U'})\,\omega_X \\
&= (A \otimes B)\,\omega_X = \psi
\end{aligned}
$$
이다. 셋째 등호는 벡터와 작용소의 대응의 (4)의 (iii)이다.

**(가)이면 (나)이다.** $\Psi = \operatorname{Op}(\psi)$라 하자. 유니터리 사상 $U$에 (가)의 $V$를 잡으면 벡터와 작용소의 대응의 (3)에 의해 $\Psi = U\Psi V^T$이다. 같은 항목의 (1)의 (v)에 의해 $V^T$도 유니터리 사상이고 $V^T(V^T)^* = \mathsf{I}$이므로
$$
\begin{aligned}
\Psi\Psi^* &= U\Psi V^T(V^T)^*\Psi^*U^* \\
&= U\Psi\Psi^*U^*
\end{aligned}
$$
이다. 곧 $R = \Psi\Psi^*$는 모든 유니터리 사상 $U$에 대하여 $RU = UR$이다.

$R$는 자기수반이므로 고윳값 $\lambda$와 이에 속하는 단위벡터인 고유벡터 $a$가 있다. $w$가 $\mathbb{C}^X$의 단위벡터이면 [[quantum-register|레지스터와 상태공간]]의 (3)의 (iv)에 의해 $Ua = w$인 유니터리 사상 $U$가 있고
$$
Rw = RUa = URa = \lambda w
$$
이다. 모든 단위벡터에서 성립하므로 $R = \lambda\,\mathsf{I}$이다. 벡터와 작용소의 대응의 (2)의 (ii)에 의해 $1 = \operatorname{tr} R = \lambda|X|$이므로 $\lambda = |X|^{-1}$이다. [[schmidt-decomposition|슈미트 분해]]의 (2)에 의해 $s_k^2 = |X|^{-1}$인 슈미트 계수가 $|X|$개이고 다른 것은 없다.
:::
