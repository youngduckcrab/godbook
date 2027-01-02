---
title: 준고전 극한에서 고윳값 세기
title_en: Semiclassical Counting of Eigenvalues
aliases: [바일 법칙, 준고전 극한, 상공간의 부피, 보어–조머펠트 조건, Weyl law, semiclassical limit, phase space volume, Bohr–Sommerfeld]
kind: theorem
field: partial-differential-equations
msc: ["35P20", "81Q20", "34L20", "35J10"]
level: grad
summary: 한 변수의 가두는 퍼텐셜에서 에너지가 정해진 값 이하인 준위의 수가 고전역학의 상공간의 넓이를 플랑크 상수로 나눈 것과 같다는 것을 오차의 한계와 함께 증명한다. 퍼텐셜을 짧은 구간마다 상수로 바꾸어 위와 아래에서 누르는 방법을 쓰고, 정확히 풀리는 경우와 수치 계산에 견준다.
requires: [rayleigh-ritz-method, rellich-theorem, quantum-harmonic-oscillator, liouville-green-approximation, weak-derivatives-of-classical-functions]
proof: full
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 11, Theorem 11.1 과 그 증명 (pp.62–65)"
    checked: original
    note: "출처는 유계 영역에서 라플라시안의 고윳값의 점근식을, 영역을 직사각형으로 나누고 디리클레 조건과 노이만 조건으로 위아래에서 누르는 방법으로 다룬다. 증명은 2차원에서 하고, 영역을 안팎에서 직사각형으로 채우는 마지막 단계는 다른 책에 맡긴다. 이 항목은 같은 방법을 퍼텐셜이 있는 한 변수의 문제에 쓴 것이고, 진술과 오차의 한계와 증명은 이 사이트에서 썼다."
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[40.1] WKB, 식 (40.6)–(40.8) (p.194)"
    checked: original
    note: "출처는 전환점이 둘인 우물의 양자화 조건 (40.6)에서 준위의 수가 상공간의 넓이를 2πħ 로 나눈 것이라는 (40.8)을 이끌어 내고, 조화진동자에서는 (40.6)이 정확하다고 적는다. 이 항목의 증명은 이 조건을 쓰지 않는다. 예시 '보어–조머펠트 조건과 견주기'의 조건이 (40.6)이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$V : \mathbb{R} \to [0, \infty)$는 연속이고 $|x| \to \infty$일 때 $V(x) \to \infty$이며, 유계인 구간마다 립시츠라고 하자. $h > 0$에 대하여
$$
\begin{aligned}
a_h(u, v) &= \tfrac{h^2}{2}\langle \mathsf{D}u, \mathsf{D}v \rangle \\
&\quad + \langle V^{1/2}u, V^{1/2}v \rangle
\end{aligned}
$$
라 하자. 정의역은 $X = \{u \in \mathbf{H}^1(\mathbb{R}; \mathbb{C}) : V^{1/2}u \in \mathbf{L}^2\}$이다. 이것은 방정식 $-\frac{h^2}{2}\psi'' + V\psi = E\psi$의 에너지이고, $h$는 단위를 모두 지우지 않고 남겨 둔 플랑크 상수의 구실을 한다. [[rayleigh-ritz-method|레일리–리츠 방법]]의 (4)의 (i)에 의해 고윳값은 $\mu_1 \le \mu_2 \le \cdots \to \infty$로 늘어선다. 실수 $E$에 대하여 $E$ 이하인 고윳값을 중복도까지 센 수를 $N_h(E)$로 쓰고, $s_+ = \max(s, 0)$으로 쓴다.

다음이 성립한다.

1. (**세는 공식**) $E \ge 0$이라 하자. $R > 0$은 $|x| > R$인 모든 $x$에서 $V(x) > E$인 수이고, $L$은 $[-R - 1, R + 1]$에서 $|V(x) - V(y)| \le L|x - y|$인 수라 하자. 그러면 $0 < h \le 1$인 모든 $h$에서
   $$
   \begin{aligned}
   &\Bigl|N_h(E) \\
   &\ - \frac{1}{\pi h}\int_{\mathbb{R}}\sqrt{2(E - V)_+}\,dx\Bigr| \\
   &\ \le (2R + 2)\Bigl(1 + \frac{\sqrt{2L}}{\pi}\Bigr)h^{-2/3}
   \end{aligned}
   $$
   이다. 특히 $h \to 0$일 때 $h\,N_h(E) \to \frac1\pi\int_{\mathbb{R}}\sqrt{2(E - V)_+}\,dx$이다.
2. (**상공간의 넓이**) $\Sigma(E)$를 $\{(x, p) : \frac12p^2 + V(x) \le E\}$의 넓이라 하면 (1)의 어림값은
   $$
   \frac{1}{\pi h}\int_{\mathbb{R}}\sqrt{2(E - V)_+}\,dx = \frac{\Sigma(E)}{2\pi h}
   $$
   이다.
3. (**정확히 풀리는 경우**) $V(x) = \frac12x^2$이면 고윳값은 $h(n + \frac12)$($n = 0, 1, 2, \dots$)이고 $\frac{\Sigma(E)}{2\pi h} = \frac Eh$이다. $E \ge 0$이면 $N_h(E)$는 $\frac Eh + \frac12$을 넘지 않는 가장 큰 정수이고 $\bigl|N_h(E) - \frac Eh\bigr| \le \frac12$이다.
4. (**거듭제곱 퍼텐셜과 높은 준위**) $s \ge 1$이고 $V(x) = |x|^s$라 하자. $E > 0$이면 $h = E^{-\frac12 - \frac1s}$일 때 $N_1(E) = N_h(1)$이다. 따라서 $E \to \infty$일 때
   $$
   \begin{aligned}
   &E^{-\frac12 - \frac1s}\,N_1(E) \\
   &\quad \to \frac1\pi\int_{-1}^1\sqrt{2(1 - |x|^s)}\,dx
   \end{aligned}
   $$
   이다.
:::

:::english
Let $V : \mathbb{R} \to [0, \infty)$ be continuous, tend to infinity, and be Lipschitz on bounded intervals. Let $N_h(E)$ be the number of eigenvalues $\le E$, with multiplicity, of $-\frac{h^2}{2}\mathsf{D}^2 + V$, defined through its form.

1. (**Counting formula**) Let $E \ge 0$, $V > E$ for $|x| > R$, and let $L$ be a Lipschitz constant of $V$ on $[-R-1, R+1]$. For $0 < h \le 1$,
   $$
   \begin{aligned}
   &\Bigl|N_h(E) - \frac{1}{\pi h}\int\sqrt{2(E - V)_+}\,dx\Bigr| \\
   &\quad \le (2R + 2)\Bigl(1 + \frac{\sqrt{2L}}{\pi}\Bigr)h^{-2/3}.
   \end{aligned}
   $$
2. (**Phase space**) The approximation equals $\Sigma(E)/(2\pi h)$, with $\Sigma(E)$ the area of $\{\frac12p^2 + V(x) \le E\}$.
3. (**An exact case**) For $V = \frac12x^2$ the eigenvalues are $h(n + \frac12)$, and $|N_h(E) - \frac Eh| \le \frac12$.
4. (**Powers and high levels**) For $V = |x|^s$, $s \ge 1$: $N_1(E) = N_h(1)$ with $h = E^{-\frac12 - \frac1s}$, so $E^{-\frac12 - \frac1s}N_1(E) \to \frac1\pi\int_{-1}^1\sqrt{2(1 - |x|^s)}\,dx$.
:::

## 직관

고전역학에서 입자의 상태는 자리와 운동량의 짝, 곧 상공간의 점 하나입니다. 양자역학에서는 점을 짚을 수 없습니다. 불확정성 때문에 상태 하나는 상공간에서 넓이 $2\pi h$쯤의 자리를 차지합니다. 그러므로 에너지가 $E$ 이하인 상태의 수는 그런 점들이 이루는 넓이를 $2\pi h$로 나눈 것과 비슷해야 합니다.

증명도 이 그림을 따릅니다. 줄을 짧은 구간으로 자르고 구간마다 퍼텐셜을 상수로 봅니다. 길이가 $\ell$인 구간에 갇힌 자유 입자의 준위는 식으로 알고 있으므로 셀 수 있습니다. 구간의 끝에 벽을 세우면 상태가 줄고, 벽을 없애고 끊어 놓으면 상태가 늡니다. 참된 수는 그 사이에 있습니다.

구간을 잘게 자르면 퍼텐셜을 상수로 본 오차는 줄지만, 구간마다 하나까지 틀릴 수 있어 그 오차가 쌓입니다. 둘이 같아지는 길이가 $h^{2/3}$입니다.

## 증명

:::idea
길이 $h^{2/3}$인 구간으로 자른다. 아래쪽 한계는 구간마다의 사인함수를 시험함수로 넣어 얻고, 위쪽 한계는 구간마다 낮은 성분이 없는 함수의 에너지가 크다는 것에서 차원을 세어 얻는다.
:::

:::hint
길이가 $\ell$인 구간에는 계수가 $p$ 이하인 작용소 $P$가 있어 $\lVert u - Pu \rVert \le \frac{\ell}{\pi p}\lVert \mathsf{D}u \rVert$이다.
:::

:::hint
$\sqrt{a} - \sqrt{b} \le \sqrt{a - b}$를 쓴다($a \ge b \ge 0$).
:::

:::proof
**1의 증명.** $\ell = h^{2/3} \le 1$이라 하고 정수 $j$마다 $I_j = (j\ell, (j + 1)\ell)$, $m_j$와 $M_j$를 $\overline{I_j}$에서의 $V$의 최솟값과 최댓값이라 하자. $m_j \le E$인 $j$ 전체를 $A$라 하자. $j \in A$이면 $\overline{I_j}$는 $[-R, R]$의 점을 품으므로 $[-R - 1, R + 1]$에 포함된다. 구간들은 겹치지 않으므로 $A$의 원소의 수는 $(2R + 2)/\ell$ 이하이다. $j \in A$이면 $M_j - m_j \le L\ell$이다.

$\theta_j = \frac{\ell}{\pi h}\sqrt{2(E - m_j)}$($j \in A$)라 하자.

**위쪽 한계.** $p_j$를 $\theta_j$보다 큰 가장 작은 정수라 하자. $1 \le p_j \le \theta_j + 1$이다. [[rellich-theorem|렐리히 정리]]의 (2)의 (ii)에 의해 계수가 $p_j$ 이하인 작용소 $P_j$가 $\mathbf{L}^2(I_j)$에 있어 모든 $w \in \mathbf{H}^1(I_j)$에서
$$
\lVert w - P_jw \rVert \le \frac{\ell}{\pi p_j}\lVert \mathsf{D}w \rVert
$$
이다. 실수부와 허수부에 쓰면 복소수값에서도 같다. $X$의 유한차원 부분공간 $F$의 모든 $u$에서 $a_h(u, u) \le E\lVert u \rVert^2$이라 하자. $\dim F > \sum_{j \in A}p_j$이면, 모든 $j \in A$에서 $P_j\operatorname{res}_{I_j}u = 0$인 $0$ 아닌 $u \in F$가 있다. $u_j = \operatorname{res}_{I_j}u$로 쓰면 $u_j \ne 0$인 $j \in A$에서
$$
\begin{aligned}
&\tfrac{h^2}{2}\lVert \mathsf{D}u_j \rVert^2 + \lVert V^{1/2}u_j \rVert^2 \\
&\ \ge \Bigl(\frac{h^2\pi^2p_j^2}{2\ell^2} + m_j\Bigr)\lVert u_j \rVert^2 \\
&\ > E\lVert u_j \rVert^2
\end{aligned}
$$
이고, $u_j \ne 0$이고 $j \notin A$이면 $\lVert V^{1/2}u_j \rVert^2 \ge m_j\lVert u_j \rVert^2 > E\lVert u_j \rVert^2$이다. $u \ne 0$이므로 모든 $j$에서 더하면 $a_h(u, u) > E\lVert u \rVert^2$이 되어 모순이다. 따라서 레일리–리츠 방법의 (4)의 (i)에 의해
$$
N_h(E) \le \sum_{j \in A}(\theta_j + 1)
$$
이다.

**아래쪽 한계.** $M_j \le E$인 $j$ 전체를 $B \subseteq A$라 하고, $j \in B$에서 $n_j$를 $\vartheta_j = \frac{\ell}{\pi h}\sqrt{2(E - M_j)}$ 이하인 가장 큰 정수라 하자. $1 \le k \le n_j$에 대하여 $I_j$에서 $\sin\frac{k\pi(x - j\ell)}{\ell}$이고 그 밖에서 $0$인 함수는 $X$의 원소를 준다([[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (2)의 (i)). 이 함수들과 그 약한 도함수들은 각각 서로 직교하므로, 이들의 생성의 모든 $u$에서
$$
\begin{aligned}
a_h(u, u) &\le \sum_{j \in B}\Bigl(\frac{h^2\pi^2n_j^2}{2\ell^2} + M_j\Bigr)\lVert u_j \rVert^2 \\
&\le E\lVert u \rVert^2
\end{aligned}
$$
이다. 따라서 $N_h(E) \ge \sum_{j \in B}n_j \ge \sum_{j \in B}(\vartheta_j - 1)$이다.

**적분과의 비교.** $S_j = \frac{1}{\pi h}\int_{I_j}\sqrt{2(E - V)_+}$라 하자. $j \notin A$이면 $S_j = 0$이다. $j \in A$이면 $I_j$에서 $0 \le (E - m_j) - (E - V)_+ \le L\ell$이므로
$$
0 \le \theta_j - S_j \le \frac{\ell\sqrt{2L\ell}}{\pi h}
$$
이다. $j \in B$이면 $(E - V) - (E - M_j) \le L\ell$이므로 $S_j - \vartheta_j$도 같은 수 이하이고, $j \in A$이지만 $M_j > E$이면 $(E - V)_+ \le M_j - m_j \le L\ell$이므로 $S_j$ 자신이 같은 수 이하이다. 따라서 $\bigl|N_h(E) - \sum_jS_j\bigr|$는
$$
\begin{aligned}
&\frac{2R + 2}{\ell}\Bigl(1 + \frac{\ell\sqrt{2L\ell}}{\pi h}\Bigr) \\
&\quad = (2R + 2)\Bigl(\frac1\ell + \frac{\sqrt{2L}}{\pi}\cdot\frac{\ell^{1/2}}{h}\Bigr)
\end{aligned}
$$
이하이다. $\ell = h^{2/3}$을 넣으면 $\frac1\ell = \frac{\ell^{1/2}}{h} = h^{-2/3}$이다.

**2의 증명.** $x$를 고정하면 $\frac12p^2 \le E - V(x)$인 $p$는 $V(x) \le E$일 때 길이가 $2\sqrt{2(E - V(x))}$인 구간이고, $V(x) > E$이면 없다.

**3의 증명.** [[quantum-harmonic-oscillator|양자 조화진동자]]의 (5)에서 $\omega = \frac1h$로 놓으면 $\frac{h^2}{2}(-\mathsf{D}\mathsf{D}u + h^{-2}x^2u) = h^2A_\omega u$이고, 그 고유벡터들은 정규직교 기저를 이루며 고윳값은 $h^2\cdot\frac1h(n + \frac12)$이다. 이들은 $a_h$의 고유벡터이기도 하고, 직교하는 기저를 이루므로 다른 고윳값은 없다. $\Sigma(E)$는 반지름이 $\sqrt{2E}$인 원판의 넓이 $2\pi E$이다. $h(n + \frac12) \le E$인 $n \ge 0$의 수는 $\frac Eh + \frac12$ 이하인 가장 큰 정수이다.

**4의 증명.** $b = E^{1/s}$이고 $w(x) = u(bx)$라 하면 $\lVert u \rVert^2 = b\lVert w \rVert^2$이고
$$
\begin{aligned}
&\tfrac12\lVert \mathsf{D}u \rVert^2 + \lVert |x|^{s/2}u \rVert^2 \\
&\ = b\Bigl(\frac{1}{2b^2}\lVert \mathsf{D}w \rVert^2 + b^s\lVert |x|^{s/2}w \rVert^2\Bigr)
\end{aligned}
$$
이다. $b^s = E$이므로 $a_1(u, u) \le E\lVert u \rVert^2$은 $h^2 = \frac{1}{b^2E}$일 때 $a_h(w, w) \le \lVert w \rVert^2$과 같다. 부분공간의 차원은 바뀌지 않으므로 레일리–리츠 방법의 (4)의 (i)에서 $N_1(E) = N_h(1)$이다. $s \ge 1$이므로 $|x|^s$은 유계인 구간마다 립시츠이고 (1)을 쓸 수 있다.
:::

:::remark[무엇을 증명하지 않았습니까?]
오차의 한계 $h^{-2/3}$은 간단한 증명에서 나온 것이고 가장 좋은 것이 아닙니다. 아래의 표에서 보듯이 실제의 오차는 훨씬 작습니다. 준위 하나하나의 자리를 말하는 **보어–조머펠트 조건** $\int\sqrt{2(E - V)_+}\,dx = \pi h(k - \frac12)$은 [[liouville-green-approximation|리우빌–그린 어림]]을 두 전환점에서 이어 붙여 얻는 규칙입니다. 여기서는 표로 견주어 보기만 하고 증명하지 않습니다. (1)은 이 조건을 쓰지 않습니다.
:::

## 예시와 반례

:::example[$V = x^4$, $E = 1$]
$\int_{-1}^1\sqrt{2(1 - x^4)}\,dx \approx 2.4721$이므로 어림값은 $\frac{0.78689}{h}$입니다. 수치로 구한 고윳값을 세면 다음과 같습니다.

| $h$ | $N_h(1)$ | 어림값 |
|---|---|---|
| $0.1$ | $8$ | $7.87$ |
| $0.03$ | $26$ | $26.23$ |
| $0.01$ | $79$ | $78.69$ |

(4)에서 $E = 100$, $h = 1$로 놓으면 어림값은 $24.88$이고 수치로 센 것은 $25$입니다.
:::

:::example[보어–조머펠트 조건과 견주기]
$V = x^4$이고 $h = 0.1$일 때 조건이 주는 값은 $\bigl(\frac{0.1\pi(k - 1/2)}{2.4721}\bigr)^{4/3}$입니다.

| $k$ | 수치로 구한 $\mu_k$ | 조건이 주는 값 |
|---|---|---|
| $1$ | $0.03101$ | $0.02536$ |
| $2$ | $0.11110$ | $0.10971$ |
| $4$ | $0.34049$ | $0.33952$ |
| $8$ | $0.93857$ | $0.93798$ |

바닥 상태에서는 $18\%$ 틀리지만 여덟째 준위에서는 $0.1\%$도 틀리지 않습니다.
:::

:::counterexample[$h$를 고정하면 몇 개를 셀 때 어림이 틀릴 수 있습니다]
$V = \frac12x^2$, $h = 1$, $E = 0.4$이면 어림값은 $0.4$이지만 $N_1(0.4) = 0$입니다. 첫째 준위가 $\frac12$이기 때문입니다. 정리는 $h$가 작을 때, 곧 세는 것이 많을 때 비율이 맞는다는 것입니다.
:::

:::counterexample[퍼텐셜이 가두지 않으면]
$V = 0$이면 $E > 0$일 때 상공간의 넓이가 무한하고, 이 항목의 가정도 성립하지 않습니다. 에너지가 $E$ 이하인 부분공간의 차원은 얼마든지 커지지만 고윳값은 하나도 없습니다. 넓이가 무한하다는 것이 준위가 무한히 많다는 뜻은 아닙니다.
:::

## 확인 질문

:::check[질량이 큰 물체의 준위는 왜 띄엄띄엄해 보이지 않습니까?]
단위를 물체의 크기에 맞추면 $h$가 아주 작아집니다. (1)에 의해 정해진 에너지 구간 안의 준위의 수는 $\frac1h$에 비례하여 커지므로, 이웃한 준위의 간격은 평균하여 $h$에 비례하여 작아집니다.
:::

:::check[$V = x^4$에서 높은 준위 $\mu_k$는 $k$의 몇 제곱으로 커집니까?]
(4)에서 $s = 4$이면 $N_1(E)$는 $E^{3/4}$에 비례하여 커지므로 $\mu_k$는 $k^{4/3}$에 비례하여 커집니다. 조화진동자에서는 $s = 2$이고 $k$에 비례하며, $s$가 커지면 벽이 있는 상자의 $k^2$에 가까워집니다.
:::
