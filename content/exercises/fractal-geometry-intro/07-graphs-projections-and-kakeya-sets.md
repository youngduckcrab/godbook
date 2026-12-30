---
written_by: Claude
status: reviewed
sources:
  - ref: allaart-kawamura-takagi
    loc: "§5.1 (p.23) — 문제 '유리수에서의 타카기 함수'와 같은 발상(함수 방정식을 되풀이해 유리수에서의 값을 자신으로 나타내고 풀며, 유리수에서의 값이 유리수라는 것을 말한다)"
  - ref: hickman-kakeya-conjecture
    loc: "Theorem 1.2 바로 뒤 (p.3) — 문제 '공간의 모든 방향을 품는 부피 0 인 집합'과 같은 구성(평면의 가케야 집합과 구간의 곱)"
added: 2026-12-30
---

:::exercise[유리수에서의 타카기 함수]
1. $\operatorname{tak}\left(\frac15\right)$과 $\operatorname{tak}\left(\frac17\right)$을 구하라.
2. $x$가 유리수이면 $\operatorname{tak}(x)$도 유리수임을 보여라.
:::

:::solution
**1.** [[takagi-function]]의 (2)를 쓴다. $x = \frac15$, $n = 2$이면 (1)의 (ii)에 의해 $\operatorname{tak}\left(\frac45\right) = \operatorname{tak}\left(-\frac15\right) = \operatorname{tak}\left(\frac15\right)$이다. $T = \operatorname{tak}\left(\frac15\right)$이라 하면
$$
\begin{aligned}
T &= \delta_{\mathbb{Z}}\left(\tfrac15\right) + \tfrac12\,\delta_{\mathbb{Z}}\left(\tfrac25\right) + \tfrac14 T \\
&= \tfrac15 + \tfrac15 + \tfrac14 T
\end{aligned}
$$
이므로 $T = \frac43 \cdot \frac25 = \frac{8}{15}$이다.

$x = \frac17$, $n = 3$이면 $\operatorname{tak}\left(\frac87\right) = \operatorname{tak}\left(\frac17\right)$이다. $T = \operatorname{tak}\left(\frac17\right)$이라 하면
$$
\begin{aligned}
T &= \tfrac17 + \tfrac12 \cdot \tfrac27 + \tfrac14 \cdot \tfrac37 + \tfrac18 T \\
&= \tfrac{11}{28} + \tfrac18 T
\end{aligned}
$$
이다. $\delta_{\mathbb{Z}}\left(\frac47\right) = \frac37$을 썼다. 따라서 $T = \frac87 \cdot \frac{11}{28} = \frac{22}{49}$이다.

**2.** $x = \frac{p}{q}$($p$는 정수, $q$는 자연수)라 하자. $q + 1$개의 정수 $2^k p$($0 \le k \le q$)를 $q$로 나눈 나머지는 많아야 $q$가지이므로, $0 \le a < b \le q$이고 $q$가 $2^b p - 2^a p$를 나누는 정수 $a$, $b$가 있다. 이때 $2^b x - 2^a x$는 정수이고, 타카기 함수의 (1)의 (ii)에 의해 $\operatorname{tak}(2^b x) = \operatorname{tak}(2^a x)$이다. 이 값을 $T$라 하자. $n = b - a \ge 1$로 두고 (2)를 $2^a x$에 쓰면
$$
T = \operatorname{tak}_n(2^a x) + \frac{T}{2^n}
$$
이므로 $T = \dfrac{\operatorname{tak}_n(2^a x)}{1 - 2^{-n}}$이다. 유리수에서 $\delta_{\mathbb{Z}}$의 값은 유리수이므로 $\operatorname{tak}_n(2^a x)$와 $T$는 유리수이다. 다시 (2)에 의해 $\operatorname{tak}(x) = \operatorname{tak}_a(x) + 2^{-a} T$도 유리수이다. $a = 0$이면 $\operatorname{tak}_0 = 0$이고 $\operatorname{tak}(x) = T$이다.
:::

:::exercise[횔더 지수로 다시 구하는 타카기 그래프의 상자 차원]
1. $0 < \eta \le 1$, $L \ge 0$이고 $f : [0, 1] \to \mathbb{R}$가 서로 다른 모든 $x, y$에서 $|f(x) - f(y)| \le L|x - y|^{\eta}$을 만족하면 $\overline{\dim}_{\mathrm B} \Gamma_f \le 2 - \eta$임을 보여라.
2. $0 < \eta < 1$이면 서로 다른 모든 실수 $x$, $y$에서
   $$
   \begin{gathered}
   |\operatorname{tak}(x) - \operatorname{tak}(y)| \\
   \le C_\eta |x - y|^{\eta}, \\
   C_\eta = 2 + \frac{1}{(1 - \eta)\ln 2}
   \end{gathered}
   $$
   임을 보여라.
3. 1과 2로 $[0, 1]$ 위의 타카기 함수의 그래프의 상자 차원이 $1$임을 다시 보여라. 1을 $\eta = 1$로 한 번에 쓸 수 없는 까닭은 무엇인가?
:::

:::solution
**1.** $f$는 연속이다. [[graph-of-the-takagi-function]]의 (1)을 $b = 2$로 쓴다. 길이가 $2^{-k}$인 구간마다 진동은 $L2^{-k\eta}$ 이하이므로 $V \le 2^k L 2^{-k\eta}$이고, $\eta \le 1$이므로 $2^k \le 2^{k(2 - \eta)}$이다. 따라서
$$
\begin{aligned}
G(\Gamma_f, 2^{-k}) &\le 2^k V + 3 \cdot 2^k \\
&\le (L + 3)\,2^{k(2 - \eta)}
\end{aligned}
$$
이다. [[box-dimension-by-grids|격자, 공, 떨어진 점으로 세기]]의 (4)와 [[box-dimension]]의 (1)의 (v)에 의해 $\overline{\dim}_{\mathrm B} \Gamma_f \le 2 - \eta$이다.

**2.** $h = |x - y| > 0$이라 하자.

*$h \le 1$일 때.* $u = (1 - \eta)\ln\frac1h \ge 0$으로 두면 $u \le e^u = h^{-(1 - \eta)}$이므로 $\ln\frac1h \le \frac{1}{1 - \eta}\,h^{\eta - 1}$이다. 또 $h \le h^\eta$이다. [[takagi-function]]의 (5)의 (ii)에 의해
$$
\begin{aligned}
&|\operatorname{tak}(x) - \operatorname{tak}(y)| \\
&\quad \le \frac{h}{\ln 2}\ln\frac1h + 2h \\
&\quad \le \frac{h^\eta}{(1 - \eta)\ln 2} + 2h^\eta = C_\eta h^\eta
\end{aligned}
$$
이다.

*$h > 1$일 때.* 타카기 함수의 값은 $0$ 이상 $1$ 이하이므로 왼쪽은 $1$ 이하이고, $C_\eta h^\eta > 1$이다.

**3.** $\Gamma$를 그 그래프라 하자. 1과 2에 의해 $0 < \eta < 1$인 모든 $\eta$에서 $\overline{\dim}_{\mathrm B} \Gamma \le 2 - \eta$이므로 $\overline{\dim}_{\mathrm B} \Gamma \le 1$이다. 타카기 함수의 그래프의 차원의 (2)에 의해 $1 \le \underline{\dim}_{\mathrm B} \Gamma$이므로 상자 차원은 $1$이다.

$\eta = 1$로 1을 쓰려면 $\operatorname{tak}$이 $[0, 1]$에서 립시츠 연속이어야 한다. 그러나 타카기 함수의 (3)에 의해 $c_{n,0} = n$($c_{0,0} = 0$이고 $c_{n+1,0} = c_{n,0} + 1$)이어서 $\operatorname{tak}(2^{-n}) - \operatorname{tak}(0) = n \cdot 2^{-n}$이고, 어떤 $L$로도 $n \le L$이 모든 $n$에서 성립하지 않는다. $C_\eta$도 $\eta$가 $1$에 가까워지면 한없이 커진다.
:::

:::exercise[두 함수를 더한 그래프]
$f, g : [0, 1] \to \mathbb{R}$는 연속함수이다.

1. $\overline{\dim}_{\mathrm B} \Gamma_g < \underline{\dim}_{\mathrm B} \Gamma_f$이면
   $$
   \begin{aligned}
   \underline{\dim}_{\mathrm B} \Gamma_{f+g} &= \underline{\dim}_{\mathrm B} \Gamma_f, \\
   \overline{\dim}_{\mathrm B} \Gamma_{f+g} &= \overline{\dim}_{\mathrm B} \Gamma_f
   \end{aligned}
   $$
   임을 보여라.
2. $W$가 $b$와 $\lambda$가 정하는 바이어슈트라스 함수이고 $\alpha = -\dfrac{\ln\lambda}{\ln b}$일 때 $[0, 1]$ 위의 $W + \operatorname{tak}$의 그래프의 상자 차원을 구하라.
3. 1의 가정을 $\overline{\dim}_{\mathrm B} \Gamma_g \le \underline{\dim}_{\mathrm B} \Gamma_f$로 바꾸면 결론이 거짓일 수 있음을 보여라.
:::

:::solution
**1.** $k \ge 0$에 대하여 $[0, 1]$을 $2^k$등분한 구간들에서의 $f$, $g$, $f + g$의 진동의 합을 각각 $V_f$, $V_g$, $V_{f+g}$라 하고, $G_f = G(\Gamma_f, 2^{-k})$, $G_g$, $G_{f+g}$도 같은 뜻으로 쓴다. 구간 하나에서 $f + g$의 진동은 두 진동의 합 이하이고([[supremum-of-function-values]]의 (4)와 삼각부등식), $f = (f + g) - g$이므로
$$
V_f - V_g \le V_{f+g} \le V_f + V_g
$$
이다. [[graph-of-the-takagi-function]]의 (1)에 의해 $2^k V_f \le G_f \le 2^k V_f + 3 \cdot 2^k$이고 $g$, $f + g$에서도 같으므로
$$
\begin{aligned}
G_{f+g} &\le G_f + G_g + 3 \cdot 2^k, \\
G_{f+g} &\ge 2^k V_f - 2^k V_g \\
&\ge G_f - G_g - 3 \cdot 2^k
\end{aligned}
$$
이다.

$\overline{\dim}_{\mathrm B} \Gamma_g < u < u' < \underline{\dim}_{\mathrm B} \Gamma_f$인 $u$, $u'$을 잡는다. 타카기 함수의 그래프의 차원의 (2)에 의해 $u > 1$이다. [[box-dimension-by-grids|격자, 공, 떨어진 점으로 세기]]의 (4)와 [[box-dimension]]의 (1)의 (i), (ii)에 의해 $k$가 어떤 $K$ 이상이면 $G_g < 2^{ku}$, $G_f > 2^{ku'}$이고, $K$를 더 크게 잡아 $2^{K(u' - u)} \ge 8$이 되게 한다. 그러면 $k \ge K$에서
$$
\begin{aligned}
G_g + 3 \cdot 2^k &\le 4 \cdot 2^{ku} \\
&\le \tfrac12 \cdot 2^{ku'} < \tfrac12 G_f
\end{aligned}
$$
이므로 $\frac12 G_f \le G_{f+g} \le 2G_f$이다. $k < K$인 유한 개의 $k$에서는 모두 양수이므로, 상수 $C \ge 2$를 크게 잡으면 모든 자연수 $k$에서 $G_{f+g} \le C G_f$이고 $G_f \le C G_{f+g}$이다. 상자 차원의 (1)의 (vi)을 두 방향으로 쓰고 격자, 공, 떨어진 점으로 세기의 (4)를 쓰면 두 등식을 얻는다.

**2.** [[box-dimension-of-the-weierstrass-graph]]의 (2)에 의해 $\dim_{\mathrm B} \Gamma_W = 2 - \alpha > 1$이고, 타카기 함수의 그래프의 차원의 (3)에 의해 $\operatorname{tak}$의 그래프의 상자 차원은 $1$이다. 1에 의해 $W + \operatorname{tak}$의 그래프의 상자 차원은 $2 - \alpha$이다.

**3.** $f = W$, $g = -W$라 하자. $\Gamma_g$는 $\Gamma_W$를 첫째 좌표축에 대해 뒤집은 것이고 뒤집기는 거리를 보존하므로 [[properties-of-box-dimension]]의 (6)에 의해 두 그래프의 상자 차원은 모두 $2 - \alpha$이다. 바꾼 가정은 등호로 성립한다. 그러나 $f + g$의 그래프는 선분 $\{(x, 0) : 0 \le x \le 1\}$이고 상자 차원의 (4)의 (iii)에 의해 그 차원은 $1$이다. $2 - \alpha > 1$이므로 결론은 거짓이다.
:::

:::exercise[어느 구간에서 보아도 같은 차원]
$W$는 $b$와 $\lambda$가 정하는 바이어슈트라스 함수이고 $\alpha = -\dfrac{\ln\lambda}{\ln b}$이다. $p < q$인 모든 실수 $p$, $q$에 대하여
$$
\Gamma[p, q] = \{(x, W(x)) : p \le x \le q\}
$$
의 상자 차원이 $2 - \alpha$임을 보여라.
:::

:::solution
$\Gamma_W = \Gamma[0, 1]$의 상자 차원은 $2 - \alpha$이다([[box-dimension-of-the-weierstrass-graph]]의 (2)).

**위에서.** $l \le p < q \le l'$인 정수 $l < l'$을 잡는다. [[weierstrass-function]]의 (1)에 의해 $W(x + 1) = W(x)$이므로 정수 $i$에 대한 $\Gamma[i, i + 1]$은 $\Gamma_W$를 평행이동한 것이고 상자 차원이 $2 - \alpha$이다([[properties-of-box-dimension]]의 (6)). $\Gamma[p, q] \subseteq \Gamma[l, l + 1] \cup \dots \cup \Gamma[l' - 1, l']$이므로 상자 차원의 성질의 (1)과 (3)에 의해 $\overline{\dim}_{\mathrm B} \Gamma[p, q] \le 2 - \alpha$이다.

**아래에서.** $\frac{2}{b^m} \le q - p$인 자연수 $m$을 잡으면 $I = \left[\frac{j}{b^m}, \frac{j+1}{b^m}\right] \subseteq [p, q]$인 정수 $j$가 있다. $0 \le t \le 1$에서 $x = \frac{j + t}{b^m}$이라 하면 바이어슈트라스 함수의 (1)과 $W(j + t) = W(t)$에 의해
$$
\begin{aligned}
W(x) &= P(t) + \lambda^m W(t), \\
P(t) &= \sum_{k=0}^{m-1} \lambda^k \cos\bigl(2\pi b^{k-m}(j + t)\bigr)
\end{aligned}
$$
이다. 이것을 $f(t) = \lambda^m W(t)$와 $P$의 합으로 본다.

- $\Gamma_f$는 $\Gamma_W$의 점의 둘째 좌표를 $\lambda^m$배 한 것이다. $0 < \lambda^m < 1$이므로 이 사상은 두 점의 거리를 $\lambda^m$배 이상 $1$배 이하로 바꾸고, 상자 차원의 성질의 (5)에 의해 $\dim_{\mathrm B} \Gamma_f = 2 - \alpha$이다.
- $P$는 유한 개의 코사인의 합이어서 도함수가 유계이고, 어떤 $L$에 대하여 $L$-립시츠이다. 앞의 문제 '횔더 지수로 다시 구하는 타카기 그래프의 상자 차원'의 1을 $\eta = 1$로 쓰면 $\overline{\dim}_{\mathrm B} \Gamma_P \le 1$이다.

$1 < 2 - \alpha$이므로 앞의 문제 '두 함수를 더한 그래프'의 1에 의해 $f + P$의 그래프의 상자 차원은 $2 - \alpha$이다. 이 그래프의 점 $(t, y)$를 $\left(\frac{j+t}{b^m}, y\right)$로 보내면 두 점의 거리는 $b^{-m}$배 이상 $1$배 이하로 바뀌고 상은 $W$의 $I$ 위의 그래프이다. 상자 차원의 성질의 (5)와 (1)에 의해
$$
2 - \alpha \le \underline{\dim}_{\mathrm B} \Gamma[p, q]
$$
이다. 두 부등식에서 $\dim_{\mathrm B} \Gamma[p, q] = 2 - \alpha$이다.
:::

:::exercise[차원이 1보다 작은 집합의 예외인 방향]
$E$를 숫자 $0$, $1$, $2$만 써서 $0.d_1d_2d_3\cdots$의 꼴로 쓸 수 있는 수 전체의 집합, 곧 $b = 10$이고 $D = \{0, 1, 2\}$일 때의 $K_D$라 하고
$$
K = \{(x, y) : x \in E,\ y \in E\} \subseteq \mathbb{R}^2
$$
라 하자.

1. $\dim_{\mathrm H} K$를 구하라.
2. $\theta = 0$과 $\theta = \dfrac{\pi}{4}$에서 $\dim_{\mathrm H} p_\theta(K)$를 구하고, 두 방향이 모두 마스트랜드의 사영 정리의 $Z_K$에 듦을 보여라.
3. $\cos\theta = \dfrac{1}{\sqrt{10}}$, $\sin\theta = \dfrac{3}{\sqrt{10}}$인 $\theta \in [0, \pi)$는 $Z_K$에 들지 않음을 보여라.
:::

:::solution
[[digit-sets-as-attractors]]의 (1)에 의해 $E$는 $d_k \in \{0, 1, 2\}$인 $\sum d_k 10^{-k}$ 전체의 집합이다. $a$가 $1$이나 $3$일 때, 자리마다 두 숫자를 따로 고를 수 있으므로
$$
\begin{aligned}
&\{x + ay : x, y \in E\} \\
&\quad = \Bigl\{\sum_{k=1}^{\infty} e_k 10^{-k} : \\
&\qquad e_k = p_k + aq_k, \\
&\qquad p_k, q_k \in \{0, 1, 2\}\Bigr\}
\end{aligned}
$$
이다. $p + q$($p, q \in \{0, 1, 2\}$)의 값 전체는 $\{0, 1, 2, 3, 4\}$이고 $p + 3q$의 값 전체는 $\{0, 1, \dots, 8\}$이며, 모두 $9$ 이하이다. 그러므로 이 집합은 $a = 1$이면 $K_{\{0, \dots, 4\}}$, $a = 3$이면 $K_{\{0, \dots, 8\}}$이다. 이런 집합의 차원은 [[dimensions-of-self-similar-examples]]의 (1)로 구한다.

**1.** 자릿수로 정한 집합의 (6)에 의해 $K$는 원소가 $9$개인 $D \times D$가 정하는 격자 집합이다. 따라서 $\dim_{\mathrm H} K = \frac{\ln 9}{\ln 10} = 0.954\cdots$이고 $\min\{1, \dim_{\mathrm H} K\} = \frac{\ln 9}{\ln 10}$이다.

**2.** $p_0(K) = E$이므로 차원은 $\frac{\ln 3}{\ln 10} = 0.477\cdots$이다. $p_{\pi/4}(K) = \left\{\frac{1}{\sqrt2}(x + y) : x, y \in E\right\}$는 $K_{\{0, \dots, 4\}}$를 $\frac{1}{\sqrt2}$배 한 것이므로 [[hausdorff-measure-under-lipschitz-maps|립시츠·횔더 사상과 하우스도르프 측도]]의 (4)에 의해 차원은 $\frac{\ln 5}{\ln 10} = 0.698\cdots$이다. 둘 다 $\frac{\ln 9}{\ln 10}$보다 작으므로 [[projections-of-compact-plane-sets]]의 (3)의 정의에 의해 $0$과 $\frac{\pi}{4}$는 $Z_K$의 원소이다.

**3.** $p_\theta(K) = \left\{\frac{1}{\sqrt{10}}(x + 3y) : x, y \in E\right\}$는 $K_{\{0, \dots, 8\}}$를 $\frac{1}{\sqrt{10}}$배 한 것이므로 차원이 $\frac{\ln 9}{\ln 10}$이다. 따라서 $\theta \notin Z_K$이다. $x + 3y$에서는 아홉 쌍 $(p, q)$가 서로 다른 숫자를 주어 자리마다 잃는 것이 없다.
:::

:::exercise[두 집합의 합 E + tF]
$E, F \subseteq \mathbb{R}$은 공집합이 아닌 콤팩트 집합이고, 실수 $t$에 대하여 $E + tF = \{x + ty : x \in E,\ y \in F\}$이다.

1. $a < b$인 모든 실수 $a$, $b$에 대하여, $a < t < b$이고
   $$
   \begin{aligned}
   &\dim_{\mathrm H}(E + tF) \ge \\
   &\min\{1, \dim_{\mathrm H} E + \dim_{\mathrm H} F\}
   \end{aligned}
   $$
   인 $t$가 있음을 보여라.
2. $C$가 칸토어의 삼분 집합일 때 $\dim_{\mathrm H}(C + tC) = 1$인 $t$ 전체의 집합은 $\mathbb{R}$에서 조밀함을 보여라. 이 집합에 $0$이 드는가?
:::

:::solution
**1.** $K = \{(x, y) : x \in E,\ y \in F\}$라 하자. [[hausdorff-dimension-of-products]]의 (4)와 (1)에 의해 $K$는 $\mathbb{R}^2$의 콤팩트 집합이고 $\dim_{\mathrm H} K \ge \dim_{\mathrm H} E + \dim_{\mathrm H} F$이다. $\cos\theta \ne 0$이고 $t = \frac{\sin\theta}{\cos\theta}$이면
$$
\begin{aligned}
&p_\theta(K) \\
&\ = \{x\cos\theta + y\sin\theta : \\
&\qquad x \in E,\ y \in F\} \\
&\ = \{z\cos\theta : z \in E + tF\}
\end{aligned}
$$
이므로 [[hausdorff-measure-under-lipschitz-maps|립시츠·횔더 사상과 하우스도르프 측도]]의 (4)에 의해 $\dim_{\mathrm H} p_\theta(K) = \dim_{\mathrm H}(E + tF)$이다. 따라서 $\theta \in [0, \pi) - Z_K$이고 $\cos\theta \ne 0$이며 $a < \frac{\sin\theta}{\cos\theta} < b$인 $\theta$를 찾으면 된다. [[projections-of-compact-plane-sets]]의 (3)에 의해 이때 차원은 $\min\{1, \dim_{\mathrm H} K\}$이기 때문이다.

$a < t_0 < b$인 $t_0$을 잡고, $t_0 \ge 0$이면 $\varepsilon = 1$, $t_0 < 0$이면 $\varepsilon = -1$이라 하자. [[inverse-cosine]]의 (4)의 (ii)에 의해
$$
\begin{aligned}
\cos\theta_0 &= \frac{\varepsilon}{\sqrt{1 + t_0^2}}, \\
\sin\theta_0 &= \frac{\varepsilon t_0}{\sqrt{1 + t_0^2}} \ge 0
\end{aligned}
$$
인 $\theta_0 \in [0, \pi]$가 있다. $\theta_0 = \pi$이면 $\cos\theta_0 = -1$이고 $\sin\theta_0 = 0$이어서 $t_0 = 0$, $\varepsilon = -1$이 되는데, 이것은 $\varepsilon$의 정의에 어긋난다. 그러므로 $\theta_0 \in [0, \pi)$이고 $\frac{\sin\theta_0}{\cos\theta_0} = t_0$이다. 코사인과 사인은 연속이므로 양수 $h$가 있어 $[\theta_0, \theta_0 + h) \subseteq [0, \pi)$이고 이 구간의 모든 $\theta$에서 $\cos\theta \ne 0$, $a < \frac{\sin\theta}{\cos\theta} < b$이다. $Z_K$는 영집합이고 [[null-set-of-reals]]의 (7)에 의해 이 구간을 포함하는 집합은 영집합이 아니므로, 이 구간에 $Z_K$의 원소가 아닌 $\theta$가 있다.

**2.** $2\dim_{\mathrm H} C = \frac{\ln 4}{\ln 3} > 1$이므로([[hausdorff-measure-of-the-cantor-set]]의 (3)) 1에 의해 $a < b$인 모든 $a$, $b$ 사이에 $\dim_{\mathrm H}(C + tC) \ge 1$인 $t$가 있다. $\mathbb{R}$의 부분집합의 차원은 $1$ 이하이므로([[hausdorff-dimension]]의 (3)의 (ii)) 등호가 성립한다. 따라서 그런 $t$ 전체의 집합은 조밀하다. $t = 0$이면 $C + tC = C$이고 차원이 $\frac{\ln 2}{\ln 3} < 1$이므로 $0$은 이 집합에 들지 않는다.
:::

:::exercise[공간의 모든 방향을 품는 부피 0인 집합]
$K \subseteq \mathbb{R}^2$가 베시코비치 집합이고 $I = \{te_1 : 0 \le t \le 1\} \subseteq \mathbb{R}^1$이라 하자. $L = K \frown I \subseteq \mathbb{R}^3$이라 하자.

1. $L$은 콤팩트이고 부피가 $0$임을 보여라.
2. $\lVert v \rVert = 1$인 모든 $v \in \mathbb{R}^3$에 대하여, $0 \le t \le 1$인 모든 $t$에서 $a + tv \in L$인 $a \in \mathbb{R}^3$이 있음을 보여라.
3. $L$의 상자 차원을 구하라.
:::

:::solution
**1.** $K$와 $I$는 콤팩트이므로 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 (vii)에 의해 $L$은 콤팩트이다. $\varepsilon > 0$이라 하자. $K$는 부피가 $0$이므로 $K$를 덮고 부피의 합이 $\varepsilon$보다 작은 닫힌 상자의 유한족 $(R_i)$가 있다. $L$은 $R_i \frown I$들로 덮이고, [[closed-box-in-rn]]의 (8)에 의해 $R_i \frown I$는 부피가 $\operatorname{vol}(R_i) \cdot 1$인 닫힌 상자이다. 부피의 합이 $\varepsilon$보다 작으므로 $L$은 [[set-of-content-zero]]의 뜻으로 부피가 $0$이다.

**2.** $v = (v_1, v_2, v_3)$이고 $w = (v_1, v_2)$, $\ell = \lVert w \rVert$라 하자. $\ell^2 + v_3^2 = 1$이므로 $0 \le \ell \le 1$이고 $|v_3| \le 1$이다. $v_3 \ge 0$이면 $z = 0$, $v_3 < 0$이면 $z = 1$로 두면, $0 \le t \le 1$에서
$$
0 \le z + tv_3 \le 1
$$
이다.

*$\ell > 0$일 때.* $u = \frac1\ell w$는 단위벡터이므로, [[besicovitch-set]]의 가케야 집합의 정의에 의해 $0 \le \tau \le 1$인 모든 $\tau$에서 $q + \tau u \in K$인 $q \in \mathbb{R}^2$가 있다. $a = (q_1, q_2, z)$로 두면
$$
a + tv = (q + t\ell u) \frown (z + tv_3)e_1
$$
이고 $0 \le t\ell \le 1$이므로 $a + tv \in L$이다.

*$\ell = 0$일 때.* $K$는 공집합이 아니므로 $q \in K$를 하나 잡고 $a = (q_1, q_2, z)$로 두면 $a + tv = q \frown (z + tv_3)e_1 \in L$이다.

**3.** [[dimension-of-plane-kakeya-sets]]의 (2)에 의해 $\dim_{\mathrm B} K = 2$이고, $I$는 서로 다른 두 점을 잇는 선분이므로 [[box-dimension]]의 (4)의 (iii)에 의해 $\dim_{\mathrm B} I = 1$이다. [[box-dimension-of-products]]의 (3)에 의해 $L$의 상자 차원은 $2 + 1 = 3$이다. $L$은 부피가 $0$이지만 상자 차원은 $\mathbb{R}^3$의 부분집합이 가질 수 있는 가장 큰 값이다.
:::
