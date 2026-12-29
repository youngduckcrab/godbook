---
title: 괴만스–윌리엄슨 정리
title_en: Goemans–Williamson Theorem
aliases: [괴만스–윌리엄슨 어림, 최대 절단의 0.878 어림, 초평면 반올림, 괴만스–윌리엄슨 상수, Goemans–Williamson approximation, random hyperplane rounding, Goemans–Williamson constant]
kind: theorem
field: optimization
msc: ["90C22", "90C27", "68W25"]
level: undergrad
summary: "무게가 0 이상일 때 최대 절단은 준정부호 완화의 최적값의 0.878 배보다 작지 않다. 완화의 가능한 점을 단위벡터들의 내적으로 쓰고, 단위공의 점마다 벡터들과의 내적의 부호로 번호를 나눈 뒤 부피로 평균하면 절단의 무게가 각의 합으로 나온다. 상수는 0 < θ ≤ π 에서 2θ/(π(1 − cos θ)) 의 최솟값이고, 0.878 보다 크고 0.879 보다 작다는 것을 유리수 어림으로 증명한다."
requires: [set, function, finite-set, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, square-root-exists, power-of-a-real-number, maximum-of-finite-set, upper-bound-and-supremum, sum-over-a-finite-set, interval, continuous-function, extreme-value-theorem, derivative, higher-derivative, derivative-and-monotonicity, convex-function, convexity-by-derivatives, standard-inner-product, norm-in-inner-product-space, cosine-and-sine, definition-of-pi, inverse-cosine, trigonometric-addition-formulas, derivatives-of-cosine-and-sine, trigonometric-values-and-pi-estimates, cone-of-positive-semidefinite-matrices, volume-between-two-half-spaces, max-cut-relaxation]
proof: full
sources:
  - ref: bubeck-convex-optimization
    loc: "6.6 Convex relaxation and randomized rounding, Theorem 6.11, Lemma 6.12 와 두 증명, 식 (6.8), Theorem 6.13, pp.345–347"
    checked: original
    note: "출처 Theorem 6.11 은 완화의 최적해 Σ 를 공분산으로 하는 정규분포에서 뽑은 벡터의 부호로 절단의 평균을 어림한다. 이 항목은 정규분포 대신 단위공의 부피를 쓰고, 출처 Lemma 6.12 의 자리에 두 반공간 사이에 낀 공의 부피의 (4)를 쓴다. 출처는 부등식 (6.8) 1 − (2/π)arcsin t ≥ 0.878(1 − t) 를 증명 없이 쓴다. t = cos θ 로 두면 (1)의 마지막 부등식에서 α₀ 을 0.878 로 바꾼 것과 같다. 쌍마다의 부등식에 0 이상인 무게를 곱해 더하는 (2)의 줄거리는 출처와 같다. p.346 은 이 논법이 라플라스 행렬의 꼴에 기댄다고 적고, Theorem 6.13 은 일반의 준정부호 행렬에 대하여 상수가 2/π 인 부등식을 증명한다. 반례 '무게가 음수인 쌍이 있으면'은 무게가 0 이상이라는 가정을 뺀 경우를 본다. (1)의 증명은 출처의 것이 아니다."
  - ref: khademi-azarshab-duality-zoo
    loc: "10.2 The Shor relaxation, Property 10.8 과 그 뒤의 두 문단, p.37"
    checked: original
    note: "출처 Property 10.8 의 αB_cut ≤ p_MC ≤ B_cut 이 (3)이고, 출처의 α 가 α₀ 이다. 출처는 최솟값이 있다는 것과 α > 0.878 을 증명 없이 적는다. 그 뒤의 문단은 최적해를 단위벡터들의 그람 행렬로 쓰고 원점을 지나는 무작위 초평면으로 가르면 각이 θ 인 변이 확률 θ/π 로 갈린다고 적는다. (2)가 그것을 부피의 비율로 적은 것이다. 상한 α₀ < 0.879 는 이 항목에서 더했다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $W$는 성분 $w_{i,j}$가 모두 $0$ 이상이고 대각성분이 모두 $0$인 $n \times n$ 대칭행렬이다. $\operatorname{cut}_W$, $\operatorname{mc}(W)$, $\operatorname{sd}(W)$, $\mathcal{E}_n$, $Q$, $\sum_{i<j}$는 [[max-cut-relaxation|최대 절단의 준정부호 완화]]의 것이다. $\arccos$는 [[inverse-cosine|아크코사인]]이고 $\pi$는 [[definition-of-pi|원주율]]이다. $0 < \theta \le \pi$인 실수 $\theta$에서
$$
r(\theta) = \frac{2\theta}{\pi(1 - \cos \theta)}
$$
로 쓴다. $\cos \theta < 1$이므로 분모는 양수이다. 다음이 성립한다.

1. (상수) 함수 $r$는 $\{\theta : 0 < \theta \le \pi\}$에서 최솟값을 갖는다. 그 최솟값을 $\alpha_0$으로 쓰면
   $$
   0.878 < \alpha_0 < 0.879
   $$
   이다. 또 $0 \le \theta \le \pi$인 모든 $\theta$에서
   $$
   \frac{\theta}{\pi} \ge \alpha_0 \cdot \frac{1 - \cos \theta}{2}
   $$
   이다.
2. (반올림) $X \in \mathcal{E}_n$이면 $0$ 이상이고 합이 $1$인 실수 $p_\varepsilon$ ($\varepsilon \in \{1, -1\}^n$)들이 있어
   $$
   \begin{aligned}
   &\sum_{\varepsilon \in \{1, -1\}^n} p_\varepsilon \operatorname{cut}_W(\varepsilon) \\
   &\quad = \sum_{i<j} w_{i,j}\,\frac{\arccos x_{i,j}}{\pi} \\
   &\quad \ge \alpha_0\langle Q, X \rangle
   \end{aligned}
   $$
   이다. 따라서 $\operatorname{cut}_W(\varepsilon) \ge \alpha_0\langle Q, X \rangle$인 $\varepsilon \in \{1, -1\}^n$이 있다. $p_\varepsilon$은 $W$에 따르지 않고 $X$만으로 정할 수 있다.
3. (괴만스–윌리엄슨 정리)
   $$
   \begin{aligned}
   \alpha_0 \operatorname{sd}(W) &\le \operatorname{mc}(W) \\
   &\le \operatorname{sd}(W)
   \end{aligned}
   $$
   이다. 특히 $\operatorname{mc}(W) \ge 0.878\operatorname{sd}(W)$이고, $W \ne O$이면 $0.878 < \dfrac{\operatorname{mc}(W)}{\operatorname{sd}(W)} \le 1$이다.
:::

:::english
$n$ is a natural number and $W$ is an $n \times n$ symmetric matrix whose entries $w_{i,j}$ are all nonnegative and whose diagonal entries are all $0$. $\operatorname{cut}_W$, $\operatorname{mc}(W)$, $\operatorname{sd}(W)$, $\mathcal{E}_n$, $Q$ and $\sum_{i<j}$ are as in the entry on the semidefinite relaxation of maximum cut. $\arccos$ is the arccosine and $\pi$ is as in the entry on that number. For real $\theta$ with $0 < \theta \le \pi$ write
$$
r(\theta) = \frac{2\theta}{\pi(1 - \cos \theta)}.
$$
Since $\cos \theta < 1$, the denominator is positive. The following hold.

1. (The constant) The function $r$ has a minimum on $\{\theta : 0 < \theta \le \pi\}$. Writing $\alpha_0$ for the minimum, we have
   $$
   0.878 < \alpha_0 < 0.879.
   $$
   Moreover, for all $\theta$ with $0 \le \theta \le \pi$,
   $$
   \frac{\theta}{\pi} \ge \alpha_0 \cdot \frac{1 - \cos \theta}{2}.
   $$
2. (Rounding) If $X \in \mathcal{E}_n$, there are real numbers $p_\varepsilon \ge 0$ ($\varepsilon \in \{1, -1\}^n$) with sum $1$ such that
   $$
   \begin{aligned}
   &\sum_{\varepsilon \in \{1, -1\}^n} p_\varepsilon \operatorname{cut}_W(\varepsilon) \\
   &\quad = \sum_{i<j} w_{i,j}\,\frac{\arccos x_{i,j}}{\pi} \\
   &\quad \ge \alpha_0\langle Q, X \rangle.
   \end{aligned}
   $$
   Hence there is $\varepsilon \in \{1, -1\}^n$ with $\operatorname{cut}_W(\varepsilon) \ge \alpha_0\langle Q, X \rangle$. The $p_\varepsilon$ can be chosen depending only on $X$ and not on $W$.
3. (Goemans–Williamson theorem) We have
   $$
   \begin{aligned}
   \alpha_0 \operatorname{sd}(W) &\le \operatorname{mc}(W) \\
   &\le \operatorname{sd}(W).
   \end{aligned}
   $$
   In particular $\operatorname{mc}(W) \ge 0.878\operatorname{sd}(W)$, and if $W \ne O$, then $0.878 < \dfrac{\operatorname{mc}(W)}{\operatorname{sd}(W)} \le 1$.
:::

## 직관

준정부호 완화를 풀면 번호마다 단위벡터 $v_i$가 하나씩 나옵니다. 무게가 큰 쌍일수록 두 벡터가 되도록 반대쪽을 보게 놓여 있습니다. 이 벡터들을 두 무리로 나누어야 합니다. 방법은 단순합니다. 원점을 지나는 초평면을 아무렇게나 하나 세우고, 어느 쪽에 있는지로 나눕니다.

두 벡터 사이의 각이 $\theta$이면 초평면이 둘을 가를 비율은 $\dfrac{\theta}{\pi}$입니다. 한편 완화에서 이 쌍이 받은 점수는 $\dfrac{1 - \cos \theta}{2}$입니다. 두 수는 $\theta = 0$, $\dfrac{\pi}{2}$, $\pi$에서 같고 그 사이에서 조금 다릅니다. 가장 손해를 보는 각에서도 갈라지는 비율은 점수의 $0.878$배를 넘습니다. 쌍마다 그러하고 무게가 $0$ 이상이므로 합에서도 그렇습니다.

초평면을 "아무렇게나" 세운다는 말은 부피로 바꿉니다. 단위공의 점 $x$마다 $x$에 수직인 초평면을 생각하고, 부호 벡터 $\varepsilon$을 주는 $x$들이 차지하는 부피의 비율을 $p_\varepsilon$이라 합니다. 평균이 어떤 수 이상이면 그 수 이상인 항이 적어도 하나 있습니다. 그것으로 충분합니다.

## 증명

:::idea
$r$는 $0$ 가까이에서 크므로 최솟값은 닫힌구간 $[1, \pi]$에서 찾으면 된다. $0.878$보다 크다는 것은, $\dfrac{\pi}{2}$까지는 $1 - \cos$가 볼록이라는 것으로, 그 뒤로는 $1 - \cos$가 오목이라 접선 아래에 있다는 것으로 보인다. 반올림은 두 반공간 사이에 낀 공의 부피를 모든 쌍에서 더한 것이다.
:::

:::hint
접선은 $\theta_0 = \dfrac{3\pi}{4} - \dfrac{1}{40}$에서 잡습니다. $\cos \theta_0$과 $\sin \theta_0$을 $\sqrt{2}$와 $\cos \dfrac{1}{40}$, $\sin \dfrac{1}{40}$으로 쓸 수 있습니다.
:::

:::hint
접선과 직선 $\dfrac{2\theta}{0.878\pi}$는 둘 다 $\theta$의 일차식이므로 $\theta = \dfrac{\pi}{2}$와 $\theta = \pi$에서만 비교하면 됩니다.
:::

:::hint
(2)에서는 $X$를 단위벡터 $v_1, \dots, v_n$의 내적으로 쓰고, 두 반공간 사이의 부피 항목의 (4)를 이 벡터들에 씁니다.
:::

:::proof
**(1)의 증명.**

*최솟값이 있다.* [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (4)의 (ii)에 의해 $1 - \cos \theta \le \dfrac{\theta^2}{2}$이고, [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)에 의해 $\pi < \dfrac{16}{5} < 4$이다. 따라서 $0 < \theta \le 1$이면
$$
r(\theta) \ge \frac{4}{\pi\theta} \ge \frac{4}{\pi} > 1
$$
이다. $r$는 $[1, \pi]$에서 연속이므로 [[extreme-value-theorem|최대·최소 정리]]에 의해 그 위에서 최솟값을 갖고, $r(\pi) = \dfrac{2\pi}{2\pi} = 1$이므로 그 최솟값은 $1$ 이하이다. $0 < \theta \le 1$에서는 $r(\theta) > 1$이므로 이것은 $0 < \theta \le \pi$ 전체에서의 최솟값이다. 마지막 부등식은 $\theta > 0$이면 $r(\theta) \ge \alpha_0$을 고쳐 쓴 것이고, $\theta = 0$이면 양쪽이 $0$이다.

*$\alpha_0 < 0.879$이다.* $\cos \dfrac{3\pi}{4} = -\cos \dfrac{\pi}{4} = -\dfrac{\sqrt{2}}{2}$이고 $1.414^2 = 1.999396 < 2$이므로 $\dfrac{\sqrt{2}}{2} > 0.707$이다. 따라서
$$
\begin{aligned}
\alpha_0 &\le r\Bigl(\frac{3\pi}{4}\Bigr) = \frac{3/2}{1 + \sqrt{2}/2} \\
&< \frac{1.5}{1.707} < 0.879
\end{aligned}
$$
이다. $0.879 \cdot 1.707 = 1.500453$이기 때문이다.

*$\pi$의 어림.* $3.14 < \pi < 3.144$임을 보인다. $\sin \dfrac{\pi}{6} = \dfrac{1}{2}$이고, $\left[0, \dfrac{\pi}{2}\right]$에서 $\sin' = \cos \ge 0$이므로 $\sin$은 이 구간에서 단조증가이다. 코사인과 사인의 도함수의 (4)의 (iii)에 의해
$$
\begin{aligned}
\sin 0.524 &\ge 0.524 - \frac{0.524^3}{6} \\
&> 0.524 - \frac{0.14388}{6} \\
&= 0.50002
\end{aligned}
$$
이다. $0.524^3 = 0.143877824$이기 때문이다. $0.524 < \dfrac{\pi}{2}$이므로 단조증가에 의해 $\dfrac{\pi}{6} < 0.524$, 곧 $\pi < 3.144$이다. 또 같은 (4)의 (i)을 $n = 4$에 쓰면 $\sin x \le x - \dfrac{x^3}{6} + \dfrac{x^5}{120}$ ($x \ge 0$)이다. $x = \dfrac{3.14}{6}$이면 $0.5233 < x < 0.5234$이고 $0.5233^3 > 0.1433$, $0.5234^5 < 0.0393$이므로
$$
\begin{aligned}
\sin x &< 0.5234 - \frac{0.1433}{6} + \frac{0.0393}{120} \\
&< 0.5234 - 0.0238 + 0.0004 \\
&= 0.5
\end{aligned}
$$
이다. 단조증가에 의해 $x < \dfrac{\pi}{6}$, 곧 $\pi > 3.14$이다.

*$0 < \theta \le \dfrac{\pi}{2}$이면 $r(\theta) \ge 1$이다.* $g(\theta) = 1 - \cos \theta$로 두면 $g''(\theta) = \cos \theta$이다. $\left[0, \dfrac{\pi}{2}\right]$에서 $\cos \theta \ge 0$이므로 [[convexity-by-derivatives|도함수로 보는 볼록]]의 (4)에 의해 $g$는 이 구간에서 볼록이고, $g(0) = 0$, $g\bigl(\tfrac{\pi}{2}\bigr) = 1$이므로 $g(\theta) \le \dfrac{2\theta}{\pi}$이다.

*$\dfrac{\pi}{2} \le \theta \le \pi$이면 $r(\theta) > 0.878$이다.* 이 구간에서는 $\cos \theta \le 0$이므로 $g$는 오목이다. $h = \dfrac{1}{40}$, $\theta_0 = \dfrac{3\pi}{4} - h$로 두면 $\theta_0$은 이 구간에 있다. $s = g'(\theta_0) = \sin \theta_0$, $c = -\cos \theta_0$으로 쓰자. 도함수로 보는 볼록의 (1)을 $-g$에 쓰면
$$
\begin{aligned}
g(\theta) &\le 1 + c + s(\theta - \theta_0) \\
&= K + s\Bigl(\theta - \frac{3\pi}{4}\Bigr), \\
K &= 1 + c + sh
\end{aligned}
$$
이다. 이 구간에서
$$
K + s\Bigl(\theta - \frac{3\pi}{4}\Bigr) < \frac{2\theta}{0.878\pi}
$$
임을 보이면 $g(\theta) < \dfrac{2\theta}{0.878\pi}$, 곧 $r(\theta) > 0.878$이다. 양쪽이 $\theta$의 일차식이므로 $\theta = \dfrac{\pi}{2}$와 $\theta = \pi$에서만 확인하면 된다. 확인할 부등식은 다음 둘이다.
$$
\begin{aligned}
K - \frac{s\pi}{4} &< \frac{1}{0.878}, \\
K + \frac{s\pi}{4} &< \frac{2}{0.878}
\end{aligned}
$$

*수의 어림.* [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (2)와 $\cos \dfrac{3\pi}{4} = -\dfrac{\sqrt{2}}{2}$, $\sin \dfrac{3\pi}{4} = \dfrac{\sqrt{2}}{2}$에 의해
$$
\begin{aligned}
s &= \frac{\sqrt{2}}{2}(\cos h + \sin h), \\
c &= \frac{\sqrt{2}}{2}(\cos h - \sin h)
\end{aligned}
$$
이다. $0.7071^2 = 0.49999041$이고 $0.70711^2 = 0.5000045521$이므로 $0.7071 < \dfrac{\sqrt{2}}{2} < 0.70711$이다. 코사인과 사인의 도함수의 (4)의 (ii), (iii)에 $h = 0.025$를 넣으면
$$
\begin{aligned}
0.99968 &< \cos h < 0.99969, \\
0.02499 &< \sin h \le 0.025
\end{aligned}
$$
이다. $1 - \dfrac{h^2}{2} = 0.9996875$, $\dfrac{h^4}{24} < 0.0000001$, $\dfrac{h^3}{6} < 0.000003$이기 때문이다. 따라서
$$
\begin{aligned}
s &> 0.7071 \cdot 1.02467 > 0.7245, \\
s &< 0.70711 \cdot 1.02469 < 0.7246, \\
c &< 0.70711 \cdot 0.9747 < 0.68923, \\
K &< 1 + 0.68923 + 0.7246 \cdot 0.025 \\
&= 1.707345
\end{aligned}
$$
이다. $3.14 < \pi < 3.144$이므로 $\dfrac{\pi}{4} > 0.785$이고 $\dfrac{\pi}{4} < 0.786$이다. 그러므로
$$
\begin{aligned}
&K - \frac{s\pi}{4} \\
&\quad < 1.707345 - 0.7245 \cdot 0.785 \\
&\quad = 1.1386125 < 1.1389, \\
&K + \frac{s\pi}{4} \\
&\quad < 1.707345 + 0.7246 \cdot 0.786 \\
&\quad = 2.2768806 < 2.2778
\end{aligned}
$$
이다. $0.878 \cdot 1.1389 = 0.9999542 < 1$이고 $0.878 \cdot 2.2778 = 1.9999084 < 2$이므로 두 부등식이 성립한다. $0 < \theta \le \dfrac{\pi}{2}$에서 $r(\theta) \ge 1$이고 $\dfrac{\pi}{2} \le \theta \le \pi$에서 $r(\theta) > 0.878$이며 $\alpha_0$은 $r$의 값의 하나이므로 $\alpha_0 > 0.878$이다.

**(2)의 증명.** [[cone-of-positive-semidefinite-matrices|양의 준정부호 행렬의 뿔]]의 (7)의 (ii)에 의해 $\sqrt{X}$의 열을 $v_1, \dots, v_n \in \mathbb{R}^n$이라 하면 $x_{i,j} = \langle v_i, v_j \rangle$이고 $\lVert v_i \rVert^2 = x_{i,i} = 1$이다. [[volume-between-two-half-spaces|두 반공간 사이에 낀 공의 부피]]의 (4)를 $m = n$, $u_i = v_i$로 쓰고 거기의 $p_\varepsilon$을 잡는다. $p_\varepsilon \ge 0$이고 합은 $1$이다. 그 (4)의 (ii)에 의해
$$
\begin{aligned}
&\sum_{\varepsilon \in \{1, -1\}^n} p_\varepsilon\,\frac{1 - \varepsilon_i\varepsilon_j}{2} \\
&\quad = \frac{1}{2}\Bigl(1 - 1 + \frac{2}{\pi}\arccos x_{i,j}\Bigr) \\
&\quad = \frac{\arccos x_{i,j}}{\pi}
\end{aligned}
$$
이다. $w_{i,j}$를 곱해 $i < j$에서 더하면 진술의 등식이다. $\theta = \arccos x_{i,j}$로 두고 (1)의 마지막 부등식을 쓰면 $\dfrac{\arccos x_{i,j}}{\pi} \ge \alpha_0 \cdot \dfrac{1 - x_{i,j}}{2}$이고, $w_{i,j} \ge 0$이므로 최대 절단의 준정부호 완화의 (1)의 식에 의해
$$
\begin{aligned}
&\sum_{i<j} w_{i,j}\,\frac{\arccos x_{i,j}}{\pi} \\
&\quad \ge \alpha_0\sum_{i<j} w_{i,j}\,\frac{1 - x_{i,j}}{2} \\
&\quad = \alpha_0\langle Q, X \rangle
\end{aligned}
$$
이다. 모든 $\varepsilon$에서 $\operatorname{cut}_W(\varepsilon) < \alpha_0\langle Q, X \rangle$라면, $p_\varepsilon$들은 $0$ 이상이고 합이 $1$이므로 $p_\varepsilon\operatorname{cut}_W(\varepsilon)$의 합도 $\alpha_0\langle Q, X \rangle$보다 작아 모순이다.

**(3)의 증명.** $\langle Q, X \rangle = \operatorname{sd}(W)$인 $X \in \mathcal{E}_n$에 (2)를 쓰면 $\operatorname{mc}(W) \ge \alpha_0\operatorname{sd}(W)$이다. $\operatorname{mc}(W) \le \operatorname{sd}(W)$는 최대 절단의 준정부호 완화의 (1)이다. 같은 항목의 (3)에 의해 $\operatorname{sd}(W) \ge 0$이고 $W \ne O$이면 $\operatorname{sd}(W) > 0$이므로 나머지 두 문장이 나온다.
:::

## 예시와 반례

:::example[오각형에서 견주어 보기]
꼭짓점이 다섯 개인 사이클에서 $\operatorname{mc}(W) = 4$이고 완화의 최적해는 이웃한 벡터 사이의 각이 $\dfrac{4\pi}{5}$인 배치입니다. 이 배치에 (2)를 쓰면 절단의 무게의 평균은 $5 \cdot \dfrac{4}{5} = 4$입니다. 최댓값이 $4$이고 평균도 $4$이므로, $p_\varepsilon > 0$인 모든 $\varepsilon$이 변 네 개를 가릅니다. 초평면을 부피가 $0$인 경우를 빼고 어떻게 세워도 가장 좋은 나누기를 얻습니다. 이때 비율 $\dfrac{\operatorname{mc}(W)}{\operatorname{sd}(W)}$는 $0.884$와 $0.885$ 사이이고 $0.878$보다 큽니다.
:::

:::example[번호가 셋이고 무게가 모두 $1$일 때]
$n = 3$이고 $w_{1,2} = w_{1,3} = w_{2,3} = 1$이면 $\operatorname{mc}(W) = 2$이고 $\operatorname{sd}(W) = \dfrac{9}{4}$입니다. 비율은 $\dfrac{8}{9}$이고 $0.888$보다 큽니다. 완화의 최적해에서는 $x_{i,j} = -\dfrac{1}{2}$이므로 각은 모두 $\dfrac{2\pi}{3}$이고, 절단의 무게의 평균은 $3 \cdot \dfrac{2}{3} = 2$입니다. $r\bigl(\tfrac{2\pi}{3}\bigr) = \dfrac{4/3}{3/2} = \dfrac{8}{9}$이라는 것과도 맞습니다.
:::

:::counterexample[무게가 음수인 쌍이 있으면]
$n = 3$이고 $w_{1,2} = w_{2,3} = 1$, $w_{1,3} = -1$이라 합시다. 단위벡터 $v_1 = (1, 0, 0)$, $v_3 = (0, 1, 0)$, $v_2 = -\dfrac{\sqrt{2}}{2}(1, 1, 0)$의 내적으로 만든 $X \in \mathcal{E}_3$에서는 $x_{1,2} = x_{2,3} = -\dfrac{\sqrt{2}}{2}$, $x_{1,3} = 0$입니다. 이웃한 두 각은 $\dfrac{3\pi}{4}$이고 $v_1$과 $v_3$ 사이의 각은 $\dfrac{\pi}{2}$이므로
$$
\begin{aligned}
&\sum_{i<j} w_{i,j}\,\frac{\arccos x_{i,j}}{\pi} \\
&\quad = \frac{3}{4} + \frac{3}{4} - \frac{1}{2} = 1, \\
&\sum_{i<j} w_{i,j}\,\frac{1 - x_{i,j}}{2} \\
&\quad = \Bigl(1 + \frac{\sqrt{2}}{2}\Bigr) - \frac{1}{2} > 1.207
\end{aligned}
$$
입니다. $0.878 \cdot 1.207 > 1.05$이므로 (2)의 부등식이 깨집니다. 무게가 음수인 쌍에서는 쌍마다의 부등식의 방향이 뒤집히기 때문입니다.
:::

## 확인 질문

:::check[$\theta$가 $0$에 가까울 때 $r(\theta)$는 어떻게 되는가? 최솟값의 존재를 보일 때 왜 이것을 먼저 보아야 하는가?]
$1 - \cos \theta \le \dfrac{\theta^2}{2}$이므로 $r(\theta) \ge \dfrac{4}{\pi\theta}$이고, $\theta$가 $0$에 가까워지면 한없이 커집니다. $\{\theta : 0 < \theta \le \pi\}$는 콤팩트가 아니므로 연속이라는 것만으로는 최솟값이 있다고 할 수 없습니다. $0$ 가까이에서 값이 크다는 것을 알아야 닫힌구간으로 줄일 수 있습니다.
:::

:::check[평균이 $\alpha_0\operatorname{sd}(W)$ 이상이라는 것에서 어떤 나누기 하나를 얻는 과정에 무작위가 필요한가?]
필요하지 않습니다. $\{1, -1\}^n$은 유한집합이고, $0$ 이상이고 합이 $1$인 수로 평균한 값은 최댓값을 넘지 않습니다. 그래서 평균 이상인 $\varepsilon$이 있습니다. 정리는 그런 $\varepsilon$이 있다는 것까지 말합니다.
:::
