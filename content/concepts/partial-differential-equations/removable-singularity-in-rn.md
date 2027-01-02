---
title: ℝⁿ 의 조화함수의 제거가능 특이점
title_en: Removable Singularities of Harmonic Functions in ℝⁿ
aliases: [조화함수의 고립 특이점, 구멍 뚫린 공의 디리클레 문제, removable singularity theorem, punctured ball]
kind: theorem
field: partial-differential-equations
msc: ["31B05", "35B60", "35J05"]
level: grad
summary: "한 점을 뺀 곳에서 조화인 함수가 그 점에서 기본해보다 느리게 커지면 그 점까지 조화함수로 늘어난다는 것을 보인다. 그래서 공의 중심에서 값을 따로 정해 준 디리클레 문제는 그 값이 경계값의 평균일 때만 풀린다. 기본해만큼 커지는 것을 허락하면 거짓이다."
requires: [harmonic-function-in-rn, fundamental-solution-of-the-laplacian, open-ball, spherical-mean-in-rn, removable-singularity-of-harmonic-functions, poisson-kernel-of-a-ball, maximum-principle-on-a-compact-set]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Layer Potentials 절, 한 점에서의 제거가능 특이점에 관한 보조정리(label lem_PotInftyU), potential.tex:305–405"
    checked: original
    note: "출처의 보조정리가 (1)이고 작은 차수의 조건도 같다. 증명도 공의 디리클레 문제의 해를 빼고 기본해의 작은 배수와 견주는 같은 길이다. 출처는 디리클레 문제의 해 w 를 누를 때 닫힌 공에서 |w| 의 최솟값 m 을 쓰고(367행), 이 항목은 그 해가 유계라는 것을 쓴다."
  - ref: lebl-guide-complex-analysis
    loc: "7.2.2소절, Exercise 7.2.13 (p.178); 7.3.1소절 Isolated singularities, Theorem 7.3.1 (pp.183–184), Exercise 7.3.2 (p.185)"
    checked: original
    note: "Theorem 7.3.1 이 n = 2 일 때의 (1)이고, 원판의 디리클레 문제의 해를 빼고 로그의 작은 배수와 견주는 증명도 같다. 그 앞의 글은 log|z| 를 이 조건이 가장 좋다는 예로 들며 (3)이 이것이다. Exercise 7.2.13 은 그 점까지 연속인 경우이다. Exercise 7.3.2 는 중심을 뺀 원판에서 디리클레 문제가 풀리지 않을 수 있음을 보이라는 것이고, 반례 '중심에서 다른 값을 요구하는 문제'와 같은 대상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 2$이고 $U \subseteq \mathbb{R}^n$은 열린집합이며 $p \in U$이다. 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]], 기본해 $\mathfrak{v}$는 [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]], $B(p, R)$와 $C(p, R)$는 [[open-ball|열린 공과 닫힌 공]], 구면 위의 평균 $\mathsf{m}$은 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 것이다.

1. (**제거가능 특이점**) $u$가 $U - \{p\}$ 위의 조화함수이고 $x \to p$일 때
   $$
   \begin{aligned}
   \lVert x - p \rVert^{n-2}\,u(x) &\to 0 \quad (n \ge 3), \\
   \frac{u(x)}{\ln\lVert x - p \rVert} &\to 0 \quad (n = 2)
   \end{aligned}
   $$
   이라 하자. 그러면 $U - \{p\}$에서 $v = u$인 $U$ 위의 조화함수 $v$가 정확히 하나 있다. 특히 $p$를 중심으로 하는 어떤 공에서 $p$를 뺀 집합 위에서 $u$가 유계이면 이 가정이 성립한다. 따라서 $U$에서 연속이고 $U - \{p\}$에서 조화인 함수는 $U$에서 조화이다.
2. (**중심의 값을 정해 준 문제**) $R > 0$이고 $\varphi : \partial B(p, R) \to \mathbb{R}$가 연속이며 $\gamma$가 실수라 하자. $C(p, R)$에서 연속이고 $B(p, R) - \{p\}$에서 조화이며, 구면에서 $\varphi$와 같고 $p$에서의 값이 $\gamma$인 함수가 있는 것은 정확히
   $$
   \gamma = \mathsf{m}\bigl(\varphi(p + R\omega)\bigr)
   $$
   일 때이다.
3. (가정을 줄일 수 없다) $u(x) = \mathfrak{v}(x - p)$는 $\mathbb{R}^n - \{p\}$에서 조화이고, $n \ge 3$이면 $\lVert x - p \rVert^{n-2}u(x)$가, $n = 2$이면 $u(x)/\ln\lVert x - p \rVert$가 $0$이 아닌 상수이다($n = 2$에서는 $\lVert x - p \rVert \ne 1$인 점에서). 이 $u$와 $\mathbb{R}^n - \{p\}$에서 같은 연속함수 $\mathbb{R}^n \to \mathbb{R}$는 없다.

(1)은 $\mathfrak{v}(x - p)$보다 작은 차수로 커지는 특이점은 없다는 뜻이다. $n = 2$이면 평면의 [[removable-singularity-of-harmonic-functions|조화함수의 제거가능 특이점]]이다.
:::

:::english
Let $n \ge 2$, let $U \subseteq \mathbb{R}^n$ be open and $p \in U$. Harmonic functions, the fundamental solution $\mathfrak{v}$, the balls $B(p, R)$ and $C(p, R)$, and the mean $\mathsf{m}$ over the sphere are those of the corresponding entries.

1. (**Removable singularity**) Let $u$ be harmonic on $U - \{p\}$, and suppose that as $x \to p$ we have $\lVert x - p \rVert^{n-2}u(x) \to 0$ if $n \ge 3$, and $u(x)/\ln\lVert x - p \rVert \to 0$ if $n = 2$. Then there is exactly one harmonic function $v$ on $U$ with $v = u$ on $U - \{p\}$. In particular the hypothesis holds if $u$ is bounded on some ball centred at $p$ with $p$ removed. Hence a function that is continuous on $U$ and harmonic on $U - \{p\}$ is harmonic on $U$.
2. (**Prescribing the value at the centre**) Let $R > 0$, let $\varphi : \partial B(p, R) \to \mathbb{R}$ be continuous and $\gamma$ a real number. A function that is continuous on $C(p, R)$, harmonic on $B(p, R) - \{p\}$, equal to $\varphi$ on the sphere and equal to $\gamma$ at $p$ exists if and only if $\gamma = \mathsf{m}(\varphi(p + R\omega))$.
3. (The hypothesis cannot be weakened) The function $u(x) = \mathfrak{v}(x - p)$ is harmonic on $\mathbb{R}^n - \{p\}$, and $\lVert x - p \rVert^{n-2}u(x)$ for $n \ge 3$, respectively $u(x)/\ln\lVert x - p \rVert$ for $n = 2$, is a nonzero constant (for $n = 2$ at the points with $\lVert x - p \rVert \ne 1$). There is no continuous function $\mathbb{R}^n \to \mathbb{R}$ equal to this $u$ on $\mathbb{R}^n - \{p\}$.

Statement (1) says that there is no singularity growing at a smaller order than $\mathfrak{v}(x - p)$. For $n = 2$ it is the theorem on removable singularities in the plane.
:::

## 직관

방 한가운데에 점 하나만큼 작은 물체를 매달고 그 온도를 $100$도로 유지하면 방의 온도가 달라질까요? (2)의 답은 아니라는 것입니다. 점은 너무 작아서 열을 전하지 못합니다. 점이 없을 때의 그 자리 온도가 마침 $100$도가 아니라면, 그 점에서 $100$도로 이어지는 정상 상태는 아예 없습니다.

점에서 열이 실제로 나오려면 그 점으로 다가갈 때 온도가 기본해만큼 커져야 합니다. 조금이라도 그보다 느리게 커지면 나오는 열의 양이 $0$이고, 그러면 그 점은 다른 점과 구별되지 않습니다. 증명은 이 경계를 그대로 씁니다. 기본해에 아무리 작은 양수 $\varepsilon$을 곱해도 점 가까이에서는 $u$보다 크므로, 차이를 $\varepsilon$배의 기본해로 눌러 놓고 $\varepsilon$을 $0$으로 보냅니다.

## 증명

:::idea
$p$를 중심으로 하는 작은 공에서 구면의 값이 $u$와 같은 디리클레 문제의 해 $h$를 만듭니다. $u - h$가 $0$임을 보이면 $h$가 늘린 함수입니다. 최대 원리는 중심에서 작은 공을 뺀 껍질에서 쓰고, 안쪽 구면의 값은 기본해의 작은 배수로 누릅니다.
:::

:::hint
$E(x) = \mathfrak{v}(Re_1) - \mathfrak{v}(x - p)$는 $0 < \lVert x - p \rVert \le R$에서 어떤 부호입니까? $x \to p$이면 어떻게 됩니까?
:::

:::hint
$\lvert u - h \rvert \le \varepsilon E$를 껍질의 두 구면에서 확인해 보십시오.
:::

:::proof
**(1).** $C(p, R) \subseteq U$인 $R > 0$을 잡는다. 평행이동해도 조화이므로 $p = 0$이라 하자. [[poisson-kernel-of-a-ball|공의 푸아송 핵]]의 (2)에 의해 $C(0, R)$에서 연속이고 $B(0, R)$에서 조화이며 구면에서 $u$와 같은 $h$가 있다. $0 < \lVert x \rVert \le R$에서
$$
E(x) = \mathfrak{v}(Re_1) - \mathfrak{v}(x)
$$
로 둔다. $\mathfrak{v}(x)$는 $\lVert x \rVert$의 순증가함수이므로 $E \ge 0$이고, $E$는 $0 < \lVert x \rVert < R$에서 조화이며, $n \ge 2$이므로 $x \to 0$일 때 $E(x) \to \infty$이고 $\mathfrak{v}(x)/E(x) \to -1$이다.

$\varepsilon > 0$이라 하자. 가정은 $u(x)/\mathfrak{v}(x) \to 0$이라는 것과 같고 $h$는 유계이므로 $x \to 0$일 때
$$
\frac{u(x) - h(x)}{E(x)} \to 0
$$
이다. 따라서 $0 < s_0 < R$인 $s_0$이 있어 $0 < \lVert x \rVert \le s_0$에서 $|u - h| \le \varepsilon E$이다. $0 < s \le s_0$이라 하고 껍질 $K = \{x : s \le \lVert x \rVert \le R\}$를 생각한다. $u - h - \varepsilon E$와 $h - u - \varepsilon E$는 $K$에서 연속이고 $K$의 내부에서 조화이다. 바깥 구면에서는 $u = h$이고 $E = 0$이므로 둘 다 $0$이고, 안쪽 구면에서는 $0$ 이하이다. [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (3)에 의해 $K$에서 $|u - h| \le \varepsilon E$이다. $0 < \lVert x \rVert \le R$인 점 $x$마다 $s \le \lVert x \rVert$인 $s$를 쓸 수 있으므로 이 부등식은 그런 모든 $x$에서 성립하고, $\varepsilon$은 임의의 양수이므로 $u(x) = h(x)$이다.

$U - \{0\}$에서 $v = u$, $B(0, R)$에서 $v = h$로 정하면 겹치는 곳에서 같으므로 $v$는 $U$ 위의 조화함수이다. 그런 조화함수는 $p$에서 연속이고 $p$는 $U - \{p\}$의 점들의 극한이므로 하나뿐이다.

$p$의 둘레에서 $u$가 유계이면 $\lVert x - p \rVert^{n-2} \to 0$($n \ge 3$), $|\ln\lVert x - p \rVert| \to \infty$($n = 2$)이므로 가정이 성립한다. $u$가 $U$에서 연속이면 $p$의 둘레에서 유계이고, 얻은 $v$는 연속이므로 $v(p) = u(p)$이다.

**(2).** $h$를 공의 푸아송 핵의 (2)에 의해 구면에서 $\varphi$인 해라 하자. $\operatorname{Poi}_R(0, \omega) = 1$이므로 $h(p) = \mathsf{m}(\varphi(p + R\omega))$이다. 따라서 $\gamma$가 이 값이면 $h$가 찾는 함수이다. 거꾸로 $v$가 진술의 함수이면 (1)에 의해 $v$는 $B(p, R)$에서 조화이고, 해의 유일성에 의해 $v = h$이므로 $\gamma = h(p)$이다.

**(3).** 기본해의 (1)에 의해 $u$는 조화이다. 정의에 의해 $n \ge 3$이면 $\lVert x - p \rVert^{n-2}u(x) = -\frac{1}{(n-2)n\kappa_n}$이고, $n = 2$이면 비가 $\frac{1}{2\pi}$이다. $x \to p$이면 $|u(x)| \to \infty$이므로 $p$까지 연속으로 늘어나지 않는다.
:::

## 예시와 반례

:::example[작은 공의 온도를 1로 유지하면]
단위 공의 표면을 $0$도로, 중심의 작은 공 $C(0, s)$의 표면을 $1$도로 유지할 때 그 사이의 온도는
$$
\begin{aligned}
u_s(x) &= \frac{\lVert x \rVert^{2-n} - 1}{s^{2-n} - 1} \quad (n \ge 3), \\
u_s(x) &= \frac{\ln\lVert x \rVert}{\ln s} \quad (n = 2)
\end{aligned}
$$
입니다. $n = 3$, $s = 0.01$이면 $\lVert x \rVert = \frac{1}{2}$에서 $\frac{1}{99} \approx 0.010$이고, $n = 2$이면 같은 자리에서 $\frac{\ln 2}{\ln 100} \approx 0.151$입니다. $s \to 0$이면 $x \ne 0$인 점마다 $u_s(x) \to 0$입니다. 작은 물체의 영향은 사라지고, 평면에서는 사라지는 속도가 로그여서 훨씬 느립니다. (2)는 그 극한에서 중심의 값 $1$이 지켜지지 않는다는 것을 말합니다.
:::

:::counterexample[중심에서 다른 값을 요구하는 문제]
$B(0, 1) - \{0\}$은 유계 열린집합이고 경계는 단위구면과 점 $0$입니다. 구면에서 $0$, 원점에서 $1$인 경계값은 연속이지만, 구면의 값의 평균이 $0$이므로 (2)에 의해 디리클레 문제의 해가 없습니다. 영역에 따라서는 연속인 경계값을 주어도 해가 없을 수 있습니다.
:::

:::counterexample[일차원에서는 점을 그냥 지나칠 수 없다]
$n = 1$이면 $u(x) = |x|$는 연속이고 $\mathbb{R}^1 - \{0\}$에서 조화이지만 $0$의 둘레에서 조화가 아닙니다. 구간 $(-1, 1)$의 양 끝에서 $0$이고 가운데에서 $1$인 $1 - |x|$도 있습니다. 직선에서는 점 하나가 영역을 둘로 나누기 때문이고, 그래서 $n \ge 2$를 가정합니다.
:::

:::remark[점이 여러 개일 때]
$U$에서 유한 개의 점을 뺀 곳에서 조화이고 그 점들의 둘레에서 유계인 함수는 (1)을 점마다 되풀이해 $U$ 위의 조화함수로 늘어납니다.
:::

## 확인 질문

:::check[$n = 3$일 때 $B(0, 1) - \{0\}$에서 조화이고 $\lvert u(x) \rvert \le \lVert x \rVert^{-1/2}$인 함수는 원점까지 조화함수로 늘어납니까?]
늘어납니다. $\lVert x \rVert \cdot |u(x)| \le \lVert x \rVert^{1/2} \to 0$이므로 (1)의 가정이 성립합니다.
:::

:::check[(1)의 증명에서 $h$ 대신 상수를 빼면 왜 안 됩니까?]
껍질의 바깥 구면에서 차가 $0$이어야 $\varepsilon E$로 누를 수 있습니다. 구면에서 $u$는 상수가 아닐 수 있으므로, 구면의 값이 같고 안에서 조화인 함수를 빼야 합니다.
:::
