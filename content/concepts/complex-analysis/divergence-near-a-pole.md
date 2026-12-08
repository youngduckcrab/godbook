---
title: 극 근처에서의 발산
title_en: Divergence near a Pole
aliases: [극 근처에서의 발산, 극의 판정, 특이점의 세 경우, behavior near a pole]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "고립 특이점 a 가 f 의 극인 것은 정확히 모든 실수 M 에 대해 a 둘레의 작은 구멍 뚫린 원판에서 |f| 가 M 보다 클 때이다. 그래서 제거가능 특이점은 a 가까이에서 유계인 것, 극은 a 가까이에서 |f| 가 어떤 수보다도 커지는 것, 진성 특이점은 둘 다 아닌 것으로 ∞ 로의 극한 없이 판정된다."
requires: [isolated-singularity, riemann-removable-singularity-theorem, pole-and-its-order, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, complex-triangle-inequality, complex-plane-as-metric-space, open-ball, open-ball-is-open, open-set-in-metric-space, limit-of-complex-function, complex-derivative, complex-derivative-rules, nth-root, exponential-function, complex-exponential-function, derivative-of-complex-exponential]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.2절 Isolated singularities, 5.2.1 소절, Definition 5.2.1 (p.124) 과 그 뒤 문단 (p.125); Exercise 5.2.11 (p.127)"
    checked: original
    note: "출처 Definition 5.2.1(p.124)은 극을 ℂ∞ 에서의 극한 lim_{z→p} f(z) = ∞ 로 정의한다. 이 사이트는 ∞ 로의 극한을 쓰지 않고 극을 거듭제곱을 곱해 메워지는 것으로 정의하므로(고립 특이점 항목), 이 항목 (1)이 '모든 실수 M 에 δ 가 있어 M < |f(z)|' 꼴로 출처의 정의와 같은 뜻임을 보인다. 출처는 정의 뒤 문단(p.125)에서 'A holomorphic function must blow up in some way if a singularity is not removable'이라 적고, 진성 특이점의 예로 e^{1/z} 를 든다. 반례 '$\\exp(1/z)$의 두 실수 방향' 은 그 대상이다. 출처 Exercise 5.2.11(p.127)은 p 로 가는 두 점열에서 f 의 극한이 둘 다 있고 서로 다르면 p 가 진성 특이점임을 보이게 한다. 반례 '$\\exp(1/z)$의 두 실수 방향' 은 0 으로 가는 두 방향에서 f 의 크기가 다르다는 것으로 진성 특이점임을 보인다는 점에서 닮은 발상이다."
  - ref: beck-first-course-complex-analysis
    loc: "Classification of Singularities 절, 정의와 예, source/sec_classificationsingul.ptx:27–127"
    checked: original
    note: "출처는 극을 lim_{z→z₀}|f(z)| = ∞ 로 정의한다(27–60줄). 이 항목 (1)은 그 조건을 ∞ 없이 적은 것이 이 사이트의 극의 정의와 같다는 것이다. 출처는 예로 1/z⁴ 가 0 에서 극을 갖는다는 것을 lim |1/z⁴| = ∞ 로 보이고(100–110줄; 예시 '$(1 + z)/z^2$의 발산' 은 같은 종류의 함수에서 그 극한을 ∞ 없이 M 과 δ 로 적는다), exp(1/z) 가 실수축의 양의 쪽에서는 커지고 음의 쪽에서는 0 으로 가므로 0 이 진성 특이점이라는 것(111–127줄)을 든다. 반례 '$\\exp(1/z)$의 두 실수 방향' 은 이 출처의 마지막 예와 같은 발상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
고립 특이점, 제거가능 특이점, 극, 진성 특이점과 국소성은 [[isolated-singularity|고립 특이점]]의 것이고, 극의 위수는 [[pole-and-its-order|극과 극의 위수]]의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{C}$의 거리와 열린 공 $B(c, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다. 정칙함수는 [[complex-derivative|복소 미분]]의 것이다.

아래에서 $G$는 $(\mathbb{C}, d)$의 열린집합이고 $a \in G$이며, $f : G - \{a\} \to \mathbb{C}$는 정칙함수이다.

1. (**극의 판정**) $a$가 $f$의 극인 것은 정확히, 모든 실수 $M$에 대하여 실수 $\delta > 0$이 있어 $B(a, \delta) \subseteq G$이고 $0 < |z - a| < \delta$인 모든 복소수 $z$에서
   $$
   M < |f(z)|
   $$
   일 때이다.
2. (**세 경우의 판정**)
   - (i) $a$가 $f$의 제거가능 특이점인 것은 정확히, 실수 $r > 0$과 실수 $M$이 있어 $B(a, r) \subseteq G$이고 $0 < |z - a| < r$인 모든 복소수 $z$에서 $|f(z)| \le M$일 때이다.
   - (ii) $a$가 $f$의 극인 것은 정확히 (1)의 조건이 성립할 때이다.
   - (iii) $a$가 $f$의 진성 특이점인 것은 정확히 다음 두 조건이 함께 성립할 때이다.
     - (가) $B(a, r) \subseteq G$인 모든 실수 $r > 0$과 모든 실수 $M$에 대하여, $0 < |z - a| < r$이고 $M < |f(z)|$인 복소수 $z$가 있다.
     - (나) 어떤 실수 $M$이 있어, $B(a, \delta) \subseteq G$인 모든 실수 $\delta > 0$에 대하여 $0 < |z - a| < \delta$이고 $|f(z)| \le M$인 복소수 $z$가 있다.
:::

:::english
Isolated singularities, removable singularities, poles, essential singularities and locality are those of the entry on isolated singularities, and the order of a pole is that of the entry on poles and their orders. Complex numbers are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ those of the entry on the field of complex numbers, and the modulus that of the entry on the modulus. The metric of $\mathbb{C}$ and open balls $B(c, r)$ are those of the entry on the metric of the complex plane, and open sets are those of the entry on open sets in a metric space, in $(\mathbb{C}, d)$. Holomorphic functions are those of the entry on the complex derivative.

Below, $G$ is an open set of $(\mathbb{C}, d)$, $a \in G$, and $f : G - \{a\} \to \mathbb{C}$ is a holomorphic function.

1. (**Test for a pole**) $a$ is a pole of $f$ exactly when for every real $M$ there is a real $\delta > 0$ with $B(a, \delta) \subseteq G$ and
   $$
   M < |f(z)|
   $$
   for all complex $z$ with $0 < |z - a| < \delta$.
2. (**Test for the three cases**)
   - (i) $a$ is a removable singularity of $f$ exactly when there are a real $r > 0$ and a real $M$ with $B(a, r) \subseteq G$ and $|f(z)| \le M$ for all complex $z$ with $0 < |z - a| < r$.
   - (ii) $a$ is a pole of $f$ exactly when the condition of (1) holds.
   - (iii) $a$ is an essential singularity of $f$ exactly when the following two conditions both hold.
     - (a) For every real $r > 0$ with $B(a, r) \subseteq G$ and every real $M$, there is a complex $z$ with $0 < |z - a| < r$ and $M < |f(z)|$.
     - (b) There is a real $M$ such that for every real $\delta > 0$ with $B(a, \delta) \subseteq G$, there is a complex $z$ with $0 < |z - a| < \delta$ and $|f(z)| \le M$.
:::

## 직관

(1)의 조건은 흔히 "$z \to a$일 때 $|f(z)| \to \infty$"라고 쓰는 것을 $\infty$ 없이 풀어 쓴 것입니다. 어떤 수 $M$을 정해도 $a$에 충분히 가까이 가면 $|f|$가 그보다 큽니다. 위수 $m$인 극에서는 $f = g/(z - a)^m$이고 $g$가 $a$ 가까이에서 $0$에서 떨어져 있으므로, 분모가 작아지는 만큼 $|f|$가 커집니다.

거꾸로 (1)의 조건이 성립하면 $M = 1$에서 $a$ 가까이의 $|f|$가 $1$보다 크므로 $1/f$는 유계이고 [[riemann-removable-singularity-theorem|리만 제거가능 특이점 정리]]로 메워집니다. 메운 값이 $0$이 아니라면 $f$가 $a$ 가까이에서 유계가 되어 조건과 어긋나므로 메운 값은 $0$이고, 그러면 $f$는 영점의 역수, 곧 극입니다. $|f| > 1$만으로는 모자랍니다. 값이 $2$인 상수함수는 그 조건을 만족하지만 제거가능 특이점을 가집니다.

(2)는 고립 특이점의 세 경우를 $|f|$의 크기만으로 가르는 표입니다. 제거가능은 "가까이에서 유계", 극은 "가까이에서 어디서나 크다"이고, 진성은 어느 쪽도 아닙니다. 진성 특이점 가까이에서 $|f|$는 아무리 큰 값도 넘는 점과 정해진 수 $M$ 아래인 점을 둘 다 가집니다.

## 증명

:::idea
⇒ 방향은 (1)의 꼴 $f = g/(z - a)^m$에서 $|g|$가 $a$ 가까이에서 $|g(a)|/2$보다 크다는 것을 씁니다. ⇐ 방향은 $1/f$를 리만 정리로 메우고, 메운 값이 $0$이므로 $f$가 영점의 역수라는 것을 씁니다.
:::

:::hint
⇒ 방향에서 $\delta = \min\bigl(\rho, \sqrt[m]{c}\bigr)$, $c = |g(a)| / \bigl(2(|M| + 1)\bigr)$로 잡습니다.
:::

:::proof
**(1)의 ⇒ 방향.** $a$가 $f$의 위수 $m$인 극이라 합시다. [[pole-and-its-order|극과 극의 위수]]의 (1)에 의해 $g(a) \ne 0$인 정칙함수 $g : G \to \mathbb{C}$로 $G - \{a\}$에서 $f(z) = g(z)/(z - a)^m$입니다. [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (i)에 의해 실수 $\rho > 0$이 있어 $B(a, \rho) \subseteq G$이고 $B(a, \rho)$의 모든 $z$에서 $|g(a)|/2 < |g(z)|$입니다.

실수 $M$이 주어졌다고 하고 $c = |g(a)| / \bigl(2(|M| + 1)\bigr)$로 두면 $c > 0$입니다. $\delta = \min\bigl(\rho, \sqrt[m]{c}\bigr)$로 두면 [[nth-root|거듭제곱근]]의 (1)에 의해 $\delta > 0$이고 $B(a, \delta) \subseteq B(a, \rho) \subseteq G$입니다. $0 < |z - a| < \delta$이면 $|z - a| < \sqrt[m]{c}$이므로 거듭제곱근의 (5)의 (ii)에 의해 $|z - a|^m < c$이고, [[power-of-a-complex-number|복소수의 거듭제곱]]의 (4)와 [[modulus-of-complex-number|절댓값]]의 (3), (4)에 의해
$$
\begin{aligned}
|f(z)| &= \frac{|g(z)|}{|z - a|^m} > \frac{|g(a)|/2}{|z - a|^m} \\
&> \frac{|g(a)|/2}{c} = |M| + 1 > M
\end{aligned}
$$
입니다. 첫 부등호는 $|g(a)|/2 < |g(z)|$와 $|z - a|^m > 0$에서, 둘째 부등호는 $0 < |z - a|^m < c$와 $|g(a)|/2 > 0$에서 나옵니다.

**(1)의 ⇐ 방향.** 조건이 성립한다고 합시다. 먼저 $a$는 $f$의 제거가능 특이점이 아닙니다. 제거가능 특이점이라면 [[riemann-removable-singularity-theorem|리만 제거가능 특이점 정리]]의 (1)의 (i) ⇒ (iii)에 의해 실수 $r > 0$, $M_0$이 있어 $0 < |z - a| < r$에서 $|f(z)| \le M_0$입니다. 조건을 $M = M_0$으로 써서 얻은 $\delta$에 대하여 $s = \min(r, \delta)/2$, $z = a + s$로 두면 $0 < |z - a| = s$이고 $s < r$, $s < \delta$이므로 $M_0 < |f(z)| \le M_0$이어서 모순입니다.

조건을 $M = 1$로 써서 실수 $\delta > 0$을 얻고 $V = B(a, \delta)$로 둡니다. $V \subseteq G$는 열린집합이고([[open-ball-is-open|열린 공은 열린집합]]의 (1)), $z \in V - \{a\}$에서 $|f(z)| > 1$이므로 $f(z) \ne 0$입니다. $V - \{a\}$는 열린집합이고([[isolated-singularity|고립 특이점]]의 (1)) $f|_{V - \{a\}}$는 정칙이므로([[complex-derivative|복소 미분]]의 (4)의 (i)), [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iii)에 의해 $z$에서의 값이 $1/f(z)$인 함수 $k : V - \{a\} \to \mathbb{C}$는 정칙함수입니다. $|k(z)| = 1/|f(z)| < 1$이므로 리만 정리의 (1)의 (iii) ⇒ (i)에 의해 $a$는 $k$의 제거가능 특이점이고, 채운 함수를 $K : V \to \mathbb{C}$라 합시다.

$K(a) = 0$입니다. $K(a) \ne 0$이라 하면, $z \in V - \{a\}$에서 $K(z) = k(z) \ne 0$이므로 $K$는 $V$의 어느 점에서도 $0$이 아니고 $1/K : V \to \mathbb{C}$는 정칙함수입니다. $z \in V - \{a\}$에서 $(1/K)(z) = f(z)$이므로 $a$는 $f|_{V - \{a\}}$의 제거가능 특이점이 되고, 고립 특이점의 (5)의 (i)에 의해 $f$의 제거가능 특이점이 되어 위에서 본 것과 어긋납니다.

따라서 $K(a) = 0$이고 $0 < |z - a| < \delta$에서 $K(z) \ne 0$이므로, [[pole-and-its-order|극과 극의 위수]]의 (3)의 (ii)에 의해 영점 $a$에서 (나)가 성립하고, 그 중복도를 $m$이라 하면 극과 극의 위수의 (3)의 (i)을 $G$ 대신 $V$, $h$ 대신 $K$로 쓰면 $z$에서의 값이 $1/K(z)$인 함수 $V - \{a\} \to \mathbb{C}$는 $a$를 위수 $m$인 극으로 갖습니다. $z \in V - \{a\}$에서 $1/K(z) = 1/k(z) = f(z)$이므로 이 함수는 $f|_{V - \{a\}}$이고, 고립 특이점의 (5)의 (ii)에 의해 $a$는 $f$의 극입니다.

**(2)의 증명.** (i)은 리만 정리의 (1)의 (i) ⇔ (iii)이고, (ii)는 (1)입니다. (iii) 진성 특이점은 제거가능 특이점도 극도 아닌 것입니다. (i)의 조건의 부정은 "$B(a, r) \subseteq G$인 모든 실수 $r > 0$과 모든 실수 $M$에 대하여, $0 < |z - a| < r$이고 $|f(z)| \le M$이 아닌, 곧 $M < |f(z)|$인 $z$가 있다"이고 이것이 (가)입니다. (1)의 조건의 부정은 "어떤 실수 $M$에 대하여, $B(a, \delta) \subseteq G$인 모든 실수 $\delta > 0$에서 $0 < |z - a| < \delta$이고 $M < |f(z)|$가 아닌, 곧 $|f(z)| \le M$인 $z$가 있다"이고 이것이 (나)입니다.
:::

## 예시와 반례

:::example[$(1 + z)/z^2$의 발산]
$z \ne 0$에서 $f(z) = (1 + z)/z^2$로 정합시다. $g(z) = 1 + z$는 정칙이고 $g(0) = 1 \ne 0$이므로 [[pole-and-its-order|극과 극의 위수]]의 (1)에 의해 $0$은 $f$의 위수 $2$인 극이고, (1)에 의해 모든 $M$에 $\delta$가 있습니다. 이 $\delta$를 직접 구해 봅시다.

실수 $M$에 $\delta = \min\bigl(1/2,\ 1/(2(|M| + 1))\bigr)$을 잡습니다. $0 < |z| < \delta$이면 [[complex-triangle-inequality|삼각부등식]]의 (4)에 의해 $|1 + z| \ge 1 - |z| > 1/2$이고, $|z| < 1$이므로 $|z|^2 \le |z| < \delta$입니다. 따라서
$$
\begin{aligned}
|f(z)| &= \frac{|1 + z|}{|z|^2} > \frac{1/2}{\delta} \\
&\ge |M| + 1 > M
\end{aligned}
$$
입니다. 예를 들어 $M = 100$이면 $\delta = 1/202$이고, $z = 1/300$에서 $|f(z)| = (301/300) \cdot 90000 = 90300 > 100$입니다.
:::

:::counterexample[$\exp(1/z)$의 두 실수 방향]
$z \ne 0$에서 $f(z) = \exp(1/z)$로 정합시다. [[complex-derivative-rules|복소 미분의 법칙]]의 (4)의 (ii)와 (5), [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1)에 의해 $f : \mathbb{C} - \{0\} \to \mathbb{C}$는 정칙함수입니다. $x \ne 0$인 실수에서 $1/\iota(x) = \iota(1/x)$이므로 [[complex-exponential-function]]의 (2)와 [[modulus-of-complex-number|절댓값]]의 (5)에 의해 $|f(\iota(x))| = \exp(1/x)$입니다(실수 $\exp$의 값은 양수입니다).

- (가)가 성립합니다. $r > 0$과 $M$이 주어지면 [[exponential-function|지수함수]]의 (4)에 의해 실수 $K$가 있어 $K < y$인 모든 실수 $y$에서 $M < \exp(y)$입니다. $x = \min\bigl(r/2,\ 1/(|K| + 1)\bigr)$로 두면 $0 < x < r$이고 $1/x \ge |K| + 1 > K$이므로 $z = \iota(x)$에서 $0 < |z| < r$이고 $M < |f(z)|$입니다. 따라서 $f$는 $0$ 가까이에서 유계가 아니고, $0$은 제거가능 특이점이 아닙니다.
- (나)가 $M = 1$로 성립합니다. $\delta > 0$이 주어지면 $z = \iota(-\delta/2)$에서 $0 < |z| = \delta/2 < \delta$이고, $1/(-\delta/2) < 0$이므로 지수함수의 (2)에 의해 $|f(z)| = \exp(-2/\delta) < \exp(0) = 1$입니다. 따라서 $0$은 극도 아닙니다.

(2)의 (iii)에 의해 $0$은 $f$의 진성 특이점입니다. 곧 $a$ 가까이에서 $|f|$가 유계가 아니라는 것만으로는 극이라고 할 수 없습니다.
:::

## 확인 질문

:::check[$r > 0$, $B(a, r) \subseteq G$이고 $0 < |z - a| < r$에서 $|f(z)| \ge 1/|z - a|$이면 $a$는 $f$의 극인가?]
그렇습니다. 실수 $M$에 $\delta = \min\bigl(r,\ 1/(|M| + 1)\bigr)$을 잡으면 $0 < |z - a| < \delta$에서 $|f(z)| \ge 1/|z - a| > 1/\delta \ge |M| + 1 > M$이므로 (1)의 조건이 성립합니다.
:::

:::check[$a$가 $f$의 극이면 $(z - a)f$도 $a$에서 (1)의 조건을 만족하는가?]
늘 그렇지는 않습니다. $a$가 $f$의 단순극이면 [[pole-and-its-order|극과 극의 위수]]의 (2)에 의해 $a$는 $(z - a) f$의 제거가능 특이점이고, (2)의 (i)에 의해 $(z - a) f$는 $a$ 가까이에서 유계라서 (1)의 조건을 만족하지 않습니다. 위수가 $2$ 이상이면 극과 극의 위수의 (1)에서 $(z - a) f(z) = g(z)/(z - a)^{m-1}$이므로 $a$는 $(z - a) f$의 위수 $m - 1$인 극이고 조건을 만족합니다.
:::
