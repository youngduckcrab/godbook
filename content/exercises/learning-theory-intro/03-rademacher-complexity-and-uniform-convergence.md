---
written_by: Claude
status: reviewed
sources:
  - ref: liang-statistical-learning-theory
    loc: "3.8절의 Basic properties of Rademacher complexity 가운데 Linear combination, p. 71 — 문제 '더한 집합과 이어 붙인 집합'의 1의 첫 등식과 같다. 출처는 함수류의 합에 대하여 적었다"
added: 2027-01-02
---

:::exercise[좌표벡터의 복잡도]
$n$이 자연수이고 $e_1, \dots, e_n$이 $\mathbb{R}^n$의 표준기저벡터라 하자. $E = \{e_1, \dots, e_n\}$, $E' = \{e_1, \dots, e_n, -e_1, \dots, -e_n\}$이다.

1. $\mathfrak{R}(E)$와 $\mathfrak{R}(E')$을 구하라.
2. $\{a \in \mathbb{R}^n : |a_1| + \dots + |a_n| \le 1\}$의 라데마허 복잡도를 구하라.
3. 1의 값을 [[finite-class-rademacher-bound|유한집합의 라데마허 복잡도]]의 (1)이 주는 한계와 견주어라.
:::

:::solution
**1.** $\langle \sigma, e_i \rangle = \sigma_i$이다. $\sigma$의 성분에 $1$이 하나라도 있으면 $\max_i \sigma_i = 1$이고, 모든 성분이 $-1$이면 $-1$이다. 앞의 경우는 $2^n - 1$개, 뒤의 경우는 $1$개이므로
$$
\begin{aligned}
\mathfrak{R}(E) &= \frac{1}{2^n} \cdot \frac{(2^n - 1) - 1}{n} \\
&= \frac{1 - 2^{1-n}}{n}
\end{aligned}
$$
이다. $n = 1$이면 $E$는 점 하나이고 값은 $0$이다. $E'$에서는 모든 $\sigma$에서 $\sigma_1, \dots, \sigma_n, -\sigma_1, \dots, -\sigma_n$의 최댓값이 $1$이므로 $\mathfrak{R}(E') = \tfrac1n$이다.

**2.** 이 집합을 $A$라 하자. $a \in A$이면 모든 $\sigma$에서
$$
\langle \sigma, a \rangle \le |a_1| + \dots + |a_n| \le 1
$$
이므로 $\mathfrak{R}(A) \le \tfrac1n$이다. 또 $E' \subseteq A$이므로 [[rademacher-complexity|라데마허 복잡도]]의 (2)에 의해 $\mathfrak{R}(A) \ge \mathfrak{R}(E') = \tfrac1n$이다. 따라서 $\mathfrak{R}(A) = \tfrac1n$이다.

**3.** 모든 벡터의 노름이 $1$이므로 한계는 $E$에서 $\tfrac{\sqrt{2\ln n}}{n}$, $E'$에서 $\tfrac{\sqrt{2\ln(2n)}}{n}$이다. $E'$에서 한계를 참값으로 나누면 $\sqrt{2\ln(2n)}$이고, $n$이 커지면 이 수는 한없이 커진다. 유한집합의 한계는 원소의 개수와 노름만 보므로, 이 예처럼 벡터마다 $0$이 아닌 성분이 하나뿐이라는 사정은 반영하지 못한다.
:::

:::exercise[더한 집합과 이어 붙인 집합]
$n$, $m$이 자연수, $A, B \subseteq \mathbb{R}^n$과 $D \subseteq \mathbb{R}^m$이 공집합이 아닌 유계집합이라 하자. $A + B = \{a + b : a \in A,\ b \in B\}$, $A - A = \{a - a' : a, a' \in A\}$로 쓰고, $a \in A$의 성분 뒤에 $c \in D$의 성분을 이어 붙인 $\mathbb{R}^{n+m}$의 벡터 $(a, c)$ 전체의 집합을 $A \times D$로 쓴다.

1. $\mathfrak{R}(A + B) = \mathfrak{R}(A) + \mathfrak{R}(B)$와 $\mathfrak{R}(A - A) = 2\,\mathfrak{R}(A)$를 보여라.
2. $(n + m)\,\mathfrak{R}(A \times D) = n\,\mathfrak{R}(A) + m\,\mathfrak{R}(D)$를 보여라.
:::

:::solution
먼저 $P$, $Q$가 공집합이 아닌 집합이고 $p : P \to \mathbb{R}$, $q : Q \to \mathbb{R}$가 위로 유계인 함수이면
$$
\begin{aligned}
&\sup_{x \in P,\, y \in Q} (p(x) + q(y)) \\
&\quad = \sup_{x \in P} p(x) + \sup_{y \in Q} q(y)
\end{aligned}
$$
임을 보이자. 왼쪽이 오른쪽 이하인 것은 모든 $x$, $y$에서 $p(x) + q(y)$가 오른쪽 이하이기 때문이다. $\varepsilon > 0$이면 [[supremum-and-arithmetic|상한과 덧셈·곱셈]]의 (6)에 의해 $p(x) > \sup p - \varepsilon$인 $x$와 $q(y) > \sup q - \varepsilon$인 $y$가 있으므로 왼쪽은 오른쪽에서 $2\varepsilon$을 뺀 것보다 크다. $\varepsilon$은 아무 양수이므로 두 쪽이 같다.

**1.** $A + B$는 유계이다. $\langle \sigma, a + b \rangle = \langle \sigma, a \rangle + \langle \sigma, b \rangle$이므로 위의 등식에 의해 모든 $\sigma \in \{-1, 1\}^n$에서
$$
\begin{aligned}
&\sup_{a \in A,\, b \in B} \frac1n\langle \sigma, a + b \rangle \\
&\quad = \sup_{a \in A} \frac1n\langle \sigma, a \rangle + \sup_{b \in B} \frac1n\langle \sigma, b \rangle
\end{aligned}
$$
이다. $2^n$개의 $\sigma$에 대하여 평균하면 첫 등식이다. $B = \{-a : a \in A\}$로 두면 $A + B = A - A$이고, [[rademacher-complexity|라데마허 복잡도]]의 (3)에 의해 $\mathfrak{R}(B) = \mathfrak{R}(A)$이므로 둘째 등식을 얻는다.

**2.** $\{-1, 1\}^{n+m}$의 원소는 $\sigma \in \{-1, 1\}^n$과 $\tau \in \{-1, 1\}^m$을 이어 붙인 것으로 꼭 한 번씩 쓰이고 $\langle (\sigma, \tau), (a, c) \rangle = \langle \sigma, a \rangle + \langle \tau, c \rangle$이다. 위의 등식에서
$$
\begin{aligned}
&\sup_{(a, c) \in A \times D} \langle (\sigma, \tau), (a, c) \rangle \\
&\quad = \sup_{a \in A} \langle \sigma, a \rangle + \sup_{c \in D} \langle \tau, c \rangle
\end{aligned}
$$
이다. 모든 $(\sigma, \tau)$에 대하여 더하고 $2^{n+m}$으로 나누자. 오른쪽의 첫 항은 $\tau$에 따라 바뀌지 않으므로 평균이 $n\,\mathfrak{R}(A)$이고, 둘째 항은 $\sigma$에 따라 바뀌지 않으므로 평균이 $m\,\mathfrak{R}(D)$이다. 왼쪽의 평균은 $(n + m)\,\mathfrak{R}(A \times D)$이다.
:::

:::exercise[복잡도가 영인 집합]
$n$이 자연수이고 $A \subseteq \mathbb{R}^n$이 공집합이 아닌 유계집합이라 하자.

1. $a, b \in A$이면 $1 \le i \le n$인 모든 $i$에서
   $$
   \mathfrak{R}(A) \ge \frac{|a_i - b_i|}{2n}
   $$
   임을 보여라.
2. $\mathfrak{R}(A) = 0$인 것은 정확히 $A$가 원소를 하나만 가질 때임을 보여라.
3. $n = 2$이고 $A = \{(0, 0), (1, 1)\}$일 때 1의 부등식이 등호로 성립하는지 보라.
:::

:::solution
**1.** $c = a - b$라 하자. $\sigma$가 $\{-1, 1\}^n$을 한 번씩 지나면 $-\sigma$도 그러하므로
$$
\begin{aligned}
2\,\mathfrak{R}(A) = \frac{1}{2^n}\sum_{\sigma} \frac1n\Bigl(&\sup_{x \in A} \langle \sigma, x \rangle \\
&+ \sup_{x \in A} \langle -\sigma, x \rangle\Bigr)
\end{aligned}
$$
이다. 괄호 안은 $\langle \sigma, a \rangle - \langle \sigma, b \rangle = \langle \sigma, c \rangle$ 이상이고, $a$와 $b$를 맞바꾸면 $-\langle \sigma, c \rangle$ 이상이기도 하다. 따라서 괄호 안은 $|\langle \sigma, c \rangle|$ 이상이다.

$i$를 정하고, $\sigma$에서 $i$번째 성분만 그대로 두고 나머지 부호를 모두 바꾼 것을 $\sigma'$이라 하자. $\sigma$가 $\{-1, 1\}^n$을 한 번씩 지나면 $\sigma'$도 그러하다. $\langle \sigma, c \rangle + \langle \sigma', c \rangle = 2\sigma_ic_i$이므로 삼각부등식에 의해
$$
|\langle \sigma, c \rangle| + |\langle \sigma', c \rangle| \ge 2|c_i|
$$
이고, 모든 $\sigma$에 대하여 평균하면 $|\langle \sigma, c \rangle|$의 평균은 $|c_i|$ 이상이다. 그러므로 $2\,\mathfrak{R}(A) \ge |c_i|/n$이다.

**2.** 원소가 하나이면 [[rademacher-complexity|라데마허 복잡도]]의 (1)의 (ii)에 의해 $0$이다. 서로 다른 $a, b \in A$가 있으면 $a_i \ne b_i$인 $i$가 있고 1에 의해 $\mathfrak{R}(A) > 0$이다.

**3.** $\sigma$마다 $\sup_{x \in A} \langle \sigma, x \rangle = \max\{0, \sigma_1 + \sigma_2\}$이다. 이 값은 $\sigma = (1, 1)$에서 $2$이고 나머지 셋에서 $0$이므로 $\mathfrak{R}(A) = \tfrac14 \cdot \tfrac12 \cdot 2 = \tfrac14$이다. 1의 오른쪽은 $\tfrac{1}{2 \cdot 2} = \tfrac14$이므로 등호로 성립한다.
:::

:::exercise[구간을 배우는 데 충분한 길이]
$\mathcal{H}$가 $\mathbb{R}$ 위에서 $x$에 $\mathbf{1}[a \le x \le b]$를 대응시키는 함수를 모든 실수 $a$, $b$에 걸쳐 모은 가설류이고, $\mu$가 $\mathcal{H}$로 실현가능한 자료분포라 하자. $\varepsilon = 0.1$, $\delta = 0.05$이다.

1. $n \ge 80$인 자연수 $n$이
   $$
   2(2n^2 + n + 1)\,2^{-n/20} \le 0.05
   $$
   를 만족하면, 확률 $0.95$ 이상으로 모든 $h \in \operatorname{ERM}_{\mathcal{H}}(s)$에서 $\operatorname{risk}_\mu(h) \le 0.1$임을 보여라.
2. 1의 부등식이 $n \ge 484$인 모든 자연수에서 성립하고 $n = 483$에서는 성립하지 않음을 보여라.
3. 성장함수의 값 대신 [[vc-bound-for-consistent-hypotheses|표본을 모두 맞힌 가설의 VC 한계]]의 (1)의 둘째 한계를 $d = 2$로 쓰면 $n = 484$로 충분하다는 결론이 나오는가?
:::

:::solution
**1.** [[vc-dimension-examples|VC 차원의 예]]의 (2)에 의해
$$
\begin{aligned}
&\operatorname{growth}_{\mathcal{H}}(2n) \\
&\quad = 1 + 2n + \frac{2n(2n - 1)}{2} \\
&\quad = 2n^2 + n + 1
\end{aligned}
$$
이다. 표본을 모두 맞힌 가설의 VC 한계의 (1)을 $\varepsilon = 0.1$에 쓴다. 조건 $n \ge 8/\varepsilon$은 $n \ge 80$이다. 그러면 $\operatorname{risk}_s(h) = 0$이고 $\operatorname{risk}_\mu(h) > 0.1$인 $h \in \mathcal{H}$가 있을 확률은 $0.05$ 이하이다. $\mu$가 실현가능하므로 [[empirical-risk-minimization|경험위험과 경험위험 최소화]]의 (1)의 (ii)에 의해 확률 $1$로 $\operatorname{ERM}_{\mathcal{H}}(s)$의 모든 가설의 경험위험은 $0$이다. 둘을 합치면 주장이 나온다.

**2.** 부등식의 왼쪽을 $f(n)$이라 하자. $(1 + \tfrac1n)^2(2n^2 + n + 1)$은 $2(n + 1)^2 + (n + 1) + 1$ 이상이므로, $n \ge 80$이면
$$
\begin{aligned}
\frac{f(n + 1)}{f(n)} &\le \Bigl(1 + \frac1n\Bigr)^2 2^{-1/20} \\
&\le \Bigl(\frac{81}{80}\Bigr)^2 2^{-1/20} < 0.991
\end{aligned}
$$
이다. 따라서 $f$의 값은 $80$부터 줄어든다. 계산하면 $f(483) \approx 0.0502$, $f(484) \approx 0.0487$이므로 부등식은 $n \ge 484$인 모든 $n$에서 성립하고 $n = 483$에서는 성립하지 않는다.

**3.** 나오지 않는다. $d = 2$일 때의 한계는 $2(en)^2\,2^{-n/20}$이고 $n = 484$에서 약 $0.180$이다. $0.05$ 이하가 되는 것은 $n \ge 526$일 때이다. 차이는 $\operatorname{growth}_{\mathcal{H}}(2n)$에서는 $n^2$의 계수가 $2$인데 어림한 $(en)^2$에서는 $e^2 \approx 7.39$인 데에서 온다. 인수가 $3.7$배쯤 커져도 지수함수가 이를 금세 덮으므로 표본의 길이는 $42$만 늘어난다.
:::

:::exercise[두 가설이 어긋나는 곳]
$X$가 공집합이 아닌 집합, $\mathcal{H} \subseteq \{0, 1\}^X$가 공집합이 아닌 가설류라 하고 $\mathcal{D} = \{|h - h'| : h, h' \in \mathcal{H}\}$라 하자. $|h - h'|$은 $h$와 $h'$의 값이 다른 점에서 $1$이고 나머지에서 $0$이다.

1. $\mathcal{D}$가 불가지론적으로 PAC 학습가능한 것은 정확히 $\mathcal{H}$가 그럴 때임을 보여라.
2. $T_0 \subseteq X$가 공집합이 아닌 가산집합이고 $(T_0, p)$가 [[discrete-probability-space|이산 확률공간]]이며, $x_1, \dots, x_n$을 $p$에서 서로 독립으로 뽑는다고 하자. 라벨은 보지 않는다. $0 < \delta < 1$이면 확률 $1 - \delta$ 이상으로 모든 $h, h' \in \mathcal{H}$에서
   $$
   \begin{aligned}
   &\Bigl| \frac{|\{i : h(x_i) \ne h'(x_i)\}|}{n} \\
   &\qquad - P(h \ne h') \Bigr| \\
   &\quad \le 2\sqrt{\frac{\ln\operatorname{growth}_{\mathcal{H}}(n)}{n}} \\
   &\qquad + \sqrt{\frac{\ln(2/\delta)}{2n}}
   \end{aligned}
   $$
   임을 보여라. $P(h \ne h')$은 $h(x) \ne h'(x)$인 $x$의 $p$에 관한 확률이다.
:::

:::solution
$\beta(u, v) = |u - v|$로 정한 $\beta$에 대하여 $\mathcal{D} = \beta(\mathcal{H}, \mathcal{H})$이다.

**1.** [[fundamental-theorem-of-statistical-learning|통계적 학습의 기본정리]]의 (1)에 의해, $\mathcal{D}$의 VC 차원이 유한한 것은 정확히 $\mathcal{H}$의 VC 차원이 유한할 때임을 보이면 된다.

$\mathcal{H}$의 VC 차원이 유한하다고 하자. $d = \max\{1, \operatorname{VCdim}\mathcal{H}\}$로 두면 [[vc-dimension-of-combined-classes|결합한 가설류의 VC 차원]]의 (2)에 의해 $\operatorname{VCdim}\mathcal{D} < 4d\log_2 6$이다.

거꾸로 $\mathcal{D}$의 VC 차원이 유한하다고 하자. $g \in \mathcal{H}$를 하나 잡으면 $\{|h - g| : h \in \mathcal{H}\} \subseteq \mathcal{D}$이다. [[vc-dimension|VC 차원]]의 (4)에 의해 왼쪽의 VC 차원은 $\operatorname{VCdim}\mathcal{H}$와 같으므로, 같은 항목의 (3)에서 $\operatorname{VCdim}\mathcal{H} \le \operatorname{VCdim}\mathcal{D} < \infty$이다.

**2.** 라벨을 모두 $0$으로 둔다. 곧 표본공간이 $\{(x, 0) : x \in T_0\}$이고 $\mu(x, 0) = p(x)$인 자료분포 $\mu$를 생각한다. $g = |h - h'|$이 $(x, 0)$에서 틀리는 것은 $g(x) = 1$, 곧 $h(x) \ne h'(x)$일 때이므로
$$
\begin{aligned}
\operatorname{risk}_\mu(g) &= P(h \ne h'), \\
\operatorname{risk}_s(g) &= \frac{|\{i : h(x_i) \ne h'(x_i)\}|}{n}
\end{aligned}
$$
이다. $\mathcal{D}$와 $\mu$에 [[vc-uniform-convergence|VC 가설류의 균등수렴]]의 (1)을 쓰면 확률 $1 - \delta$ 이상으로 모든 $g \in \mathcal{D}$에서 두 값의 차는
$$
\sqrt{\frac{2\ln\operatorname{growth}_{\mathcal{D}}(n)}{n}} + \sqrt{\frac{\ln(2/\delta)}{2n}}
$$
이하이다. 결합한 가설류의 VC 차원의 (1)에 의해 $\operatorname{growth}_{\mathcal{D}}(n) \le \operatorname{growth}_{\mathcal{H}}(n)^2$이므로 첫 항은 $2\sqrt{\ln\operatorname{growth}_{\mathcal{H}}(n)/n}$ 이하이다. 이 부등식은 라벨이 없는 자료만으로 모든 두 가설이 얼마나 다른지를 한꺼번에 어림할 수 있다는 말이다.
:::

:::exercise[한 자료분포에서는 작은 복잡도]
$X = \mathbb{N}$, $\mathcal{H} = \{0, 1\}^{\mathbb{N}}$이고, $\mu$가 표본공간 $\{(j, 0) : j \in \mathbb{N}\}$과 $\mu(j, 0) = 2^{-j}$으로 정해진 자료분포라 하자. $F = \{\ell_h : h \in \mathcal{H}\}$는 $\mathcal{H}$의 0–1 손실의 함수류이고 $n$은 자연수이다.

1. 표본 $s$의 입력 $x_1, \dots, x_n$에 나오는 서로 다른 수의 개수를 $K(s)$라 할 때
   $$
   \mathbb{E}_{\mu^n}(K) \le \log_2 n + 2
   $$
   임을 보여라.
2. $\displaystyle\mathfrak{R}_{\mu, n}(F) \le \frac12\sqrt{\frac{2\ln(4n)}{n}}$ 임을 보여라.
3. 이 $\mu$에서는 $n$이 커질 때 $\sup_{h \in \mathcal{H}} (\operatorname{risk}_\mu(h) - \operatorname{risk}_s(h))$의 기댓값이 $0$으로 수렴함을 보이고, 이것이 [[fundamental-theorem-of-statistical-learning|통계적 학습의 기본정리]]와 어긋나지 않는 까닭을 말하라.
:::

:::solution
**1.** $m$을 $\log_2 n \le m < \log_2 n + 1$인 정수라 하자. $n \ge 1$이므로 $m \ge 0$이다. 나온 수 가운데 $m$ 이하인 것은 많아야 $m$가지이고, $m$보다 큰 것은 많아야 $x_i > m$인 $i$의 개수만큼 있다. 곧
$$
K(s) \le m + |\{i : x_i > m\}|
$$
이다. 입력이 $m$보다 클 확률은 $2^{-m-1} + 2^{-m-2} + \cdots = 2^{-m}$이므로, [[linearity-of-expectation|기댓값의 선형성]]에 의해 오른쪽의 기댓값은 $m + n2^{-m}$이다. $2^m \ge n$이므로 이것은 $m + 1 < \log_2 n + 2$ 이하이다.

**2.** $s$를 정하자. $F(s)$의 벡터의 $i$번째 성분은 $h(x_i)$이므로 벡터는 나온 $K(s)$개의 수에서의 $h$의 값으로 정해진다. 따라서 $F(s)$의 원소는 $2^{K(s)}$개이다. 성분은 $0$ 아니면 $1$이므로 [[finite-class-rademacher-bound|유한집합의 라데마허 복잡도]]의 (2)의 (ii)에 의해
$$
\mathfrak{R}_s(F) \le \frac12\sqrt{\frac{2K(s)\ln 2}{n}}
$$
이다. $1 \le K \le n$이므로 $\sqrt{K}$의 분산이 있고, [[variance|분산]]의 (2)에 의해 $\mathbb{E}_{\mu^n}(\sqrt{K})^2 \le \mathbb{E}_{\mu^n}(K)$이다. 그러므로 1에서
$$
\begin{aligned}
\mathfrak{R}_{\mu, n}(F) &\le \frac12\sqrt{\frac{2\ln 2 \cdot (\log_2 n + 2)}{n}} \\
&= \frac12\sqrt{\frac{2\ln(4n)}{n}}
\end{aligned}
$$
이다. 마지막에는 $\ln 2 \cdot \log_2 n = \ln n$과 $2\ln 2 = \ln 4$를 썼다.

**3.** $\operatorname{risk}_\mu(h) = \mathbb{E}_\mu(\ell_h)$이고 $\operatorname{risk}_s(h) = \mathbb{E}_s(\ell_h)$이다. [[symmetrization-inequality|대칭화 부등식]]의 (2)와 이 문제의 2에 의해 기댓값은 $\sqrt{2\ln(4n)/n}$ 이하이다. 한편 $s$에 나오지 않는 수에서만 $1$인 $h$를 보면 이 상한은 $0$보다 크므로 기댓값은 $0$ 이상이다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 $\ln(4n)/n$은 $0$으로 수렴하므로 기댓값도 $0$으로 수렴한다.

$\mathcal{H}$는 $\mathbb{N}$의 모든 유한 부분집합을 부수므로 VC 차원이 $\infty$이고, 기본정리의 (1)에 의해 균등수렴 성질을 갖지 않는다. 균등수렴 성질은 $\varepsilon$과 $\delta$만으로 정한 길이 $N$이 **모든** 자료분포에서 통할 것을 요구한다. 여기서 보인 것은 자료분포 하나에서의 일이다. 기본정리의 (2)가 주는 나쁜 자료분포는 길이 $m$마다 다르고, 원소가 $2m$개인 집합 위의 균등 분포이다. 라데마허 복잡도 $\mathfrak{R}_{\mu, n}$은 $\mu$에 따라 달라지므로 이런 차이를 나타낼 수 있고, VC 차원은 가설류만으로 정해지므로 나타내지 못한다.
:::

:::exercise[가설류를 여럿 두고 고르기]
$X$가 공집합이 아닌 집합이고, 자연수 $k$마다 공집합이 아닌 가설류 $\mathcal{H}_k \subseteq \{0, 1\}^X$가 정해져 있다고 하자. $n$은 자연수, $0 < \delta < 1$이고
$$
\begin{aligned}
r_k &= \sqrt{\frac{2\ln\operatorname{growth}_{\mathcal{H}_k}(n)}{n}} \\
&\quad + \sqrt{\frac{(k + 1)\ln 2 + \ln(1/\delta)}{2n}}
\end{aligned}
$$
로 둔다. $\mu$는 $X \times \{0, 1\}$ 위의 자료분포이다.

1. 확률 $1 - \delta$ 이상으로, 모든 자연수 $k$와 모든 $h \in \mathcal{H}_k$에서 $|\operatorname{risk}_s(h) - \operatorname{risk}_\mu(h)| \le r_k$임을 보여라.
2. 1의 부등식들이 성립하는 $s$에서, 자연수 $k$와 $h \in \mathcal{H}_k$가 모든 자연수 $k'$과 $h' \in \mathcal{H}_{k'}$에 대하여 $\operatorname{risk}_s(h) + r_k \le \operatorname{risk}_s(h') + r_{k'}$을 만족하면
   $$
   \begin{aligned}
   &\operatorname{risk}_\mu(h) \\
   &\quad \le \inf_{k'} \bigl(\operatorname{risk}_\mu(\mathcal{H}_{k'}) + 2r_{k'}\bigr)
   \end{aligned}
   $$
   임을 보여라.
3. $X = \mathbb{N}$이고 $\mathcal{H}_k$가 $k$보다 큰 모든 수에서 값이 $0$인 함수 전체의 집합일 때, $\mathcal{H}_k$마다의 VC 차원과 합집합의 VC 차원을 구하라. 합집합은 PAC 학습가능한가?
:::

:::solution
**1.** $\delta_k = 2^{-k}\delta$로 두면 $\ln(2/\delta_k) = (k + 1)\ln 2 + \ln(1/\delta)$이므로, $r_k$는 [[vc-uniform-convergence|VC 가설류의 균등수렴]]의 (1)을 $\mathcal{H}_k$와 $\delta_k$에 썼을 때의 오른쪽이다. 따라서 $|\operatorname{risk}_s(h) - \operatorname{risk}_\mu(h)| > r_k$인 $h \in \mathcal{H}_k$가 있을 확률은 $2^{-k}\delta$ 이하이다. [[properties-of-probability|확률의 기본 성질]]의 (7)의 (ii)에 의해 이런 일이 어떤 $k$에서 일어날 확률은 $\delta\sum_{k=1}^{\infty} 2^{-k} = \delta$ 이하이다.

**2.** $k'$이 자연수이고 $h' \in \mathcal{H}_{k'}$이라 하자. 1의 부등식을 $h$와 $h'$에 한 번씩 쓰면
$$
\begin{aligned}
\operatorname{risk}_\mu(h) &\le \operatorname{risk}_s(h) + r_k \\
&\le \operatorname{risk}_s(h') + r_{k'} \\
&\le \operatorname{risk}_\mu(h') + 2r_{k'}
\end{aligned}
$$
이다. $h'$에 대하여 하한을 잡으면 $\operatorname{risk}_\mu(h) \le \operatorname{risk}_\mu(\mathcal{H}_{k'}) + 2r_{k'}$이고, 이것이 모든 $k'$에서 성립하므로 $k'$에 대하여 하한을 잡는다.

**3.** $\mathcal{H}_k$는 $\{1, \dots, k\}$를 부순다. $k$보다 큰 수를 원소로 갖는 집합은 그 수에서 값이 $1$인 함수가 없어 부서지지 않으므로, 부서지는 집합은 $\{1, \dots, k\}$의 부분집합이다. 따라서 $\operatorname{VCdim}\mathcal{H}_k = k$이다. 합집합은 모든 $k$에서 $\{1, \dots, k\}$를 부수므로 VC 차원이 $\infty$이고, [[fundamental-theorem-of-statistical-learning|통계적 학습의 기본정리]]의 (1)에 의해 실현가능한 경우에도 PAC 학습가능하지 않다. 그래도 1과 2의 한계는 쓸 수 있다. 합집합의 가설 $h$를 하나 정하면 $h \in \mathcal{H}_k$인 $k$가 있고, 그 $k$의 $r_k$는 $n$이 커지면 $0$으로 수렴한다. 다만 $r_k$가 정해진 오차보다 작아지는 $n$이 $k$에 따라 달라지므로 모든 가설에 통하는 길이는 없다.
:::
