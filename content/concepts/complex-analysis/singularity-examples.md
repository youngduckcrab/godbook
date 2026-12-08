---
title: 고립 특이점의 예
title_en: Examples of Isolated Singularities
aliases: [고립 특이점의 분류의 예, 극과 진성 특이점의 예, examples of poles and essential singularities]
kind: proposition
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "유리함수의 두 극, 지수함수로 만든 함수의 위수 2 인 극과 단순극들, 거듭제곱을 곱해도 남는 exp(1/z) 의 진성 특이점을 로랑 계수로 판정하고 주요부를 구한다. 끝으로 한 점에 특이점이 모여드는 함수에서는 그 점이 고립 특이점조차 아니라는 것을 본다."
requires: [isolated-singularity, riemann-removable-singularity-theorem, pole-and-its-order, principal-part, laurent-classification-of-singularities, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, complex-series, complex-plane-as-metric-space, open-ball, open-ball-is-open, complex-derivative, complex-derivative-rules, holomorphic-derivatives-and-cauchy-estimates, holomorphic-functions-have-power-series, complex-exponential-function, derivative-of-complex-exponential, complex-exponential-is-onto, definition-of-pi, factorial-from-zero, archimedean-property, laurent-series, laurent-expansion-on-punctured-disk]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.2절 Isolated singularities, 5.2.1 소절, Definition 5.2.1 뒤 문단 (p.125), Exercise 5.2.4 (p.125); 5.2.2 소절, Definition 5.2.6 뒤 문단 (p.128), Exercise 5.2.17 (p.128); 4.4절 Laurent series (p.107); 5.3절 연습문제, Exercise 5.3.4 (p.135)"
    checked: original
    note: "출처는 Definition 5.2.1 뒤 문단(p.125)에서 극의 예로 1/z, 진성 특이점의 예로 e^{1/z} 를 들고, Definition 5.2.6 뒤 문단(p.128)에서 e^{1/z} = Σ_{n=−∞}^{0} z^n/(−n)! 으로 써서 주요부가 무한하므로 0 이 진성 특이점이라 한다. (3)의 m = 0 인 경우가 그 계산이다. Exercise 5.2.17(p.128)은 f 가 p 에서 극을 가지면 e^{f(z)} 가 진성 특이점을 가진다는 것을 보이게 하고 단순극부터 하라고 힌트를 준다. exp(1/z) 는 그 단순극 f(z) = 1/z 의 경우이다. Exercise 5.2.4(p.125)는 p 로 수렴하는 점열 {z_n} 과 p 를 뺀 집합 위의 유계 정칙함수가 연장된다는 것을 보이게 하는데, (4)의 반례는 0 으로 모여드는 점열 1/(2πin) 을 뺀 집합 위의 함수라는 점에서 같은 모양의 정의역을 쓴다. 4.4절(p.107)도 e^{1/z} 의 로랑 급수 Σ_{n=−∞}^{0} z^n/(−n)! 을 적는다. Exercise 5.3.4(p.135)는 모든 정수 n 에서 ∫_{∂𝔻} z^n e^{1/z} dz 를 구하게 하는데, n = m ≥ 0 이면 피적분함수는 (3)의 f_m 과 같은 함수이고 그 적분은 (3)의 d_1 = 1/(m + 1)! 로 정해진다."
  - ref: beck-first-course-complex-analysis
    loc: "Laurent Series 절, 첫 문단과 첫 예, source/sec_LaurentSeries.ptx:1–53; Classification of Singularities 절, 예들, source/sec_classificationsingul.ptx:61–127; 9장 연습문제 2, source/exercises-chap9.ptx:14–56; 9장 연습문제 ex_9_2, source/exercises-chap9.ptx:72–138"
    checked: original
    note: "출처의 예는 (exp(z) − 1)/z 의 제거가능 특이점(61–80줄), 1/sin(z) − 1/z 의 제거가능 특이점(81–99줄), 1/z⁴ 의 극(100–110줄), exp(1/z) 의 진성 특이점(111–127줄)이다. (3)은 마지막 예의 함수를 로랑 계수로 다시 판정하고 z^m 을 곱한 함수로 넓힌 것이다. Laurent Series 절의 첫 문단(1–31줄)은 exp(1/z) = Σ_{k≥0} (1/k!) z^{−k} 를 음의 지수가 있는 급수의 보기로 들고, 첫 예(46–53줄)는 이것이 중심 0 의 로랑 급수라고 한다. (3)의 m = 0 인 경우의 계산이 그것이다. 9장 연습문제 2(14–56줄)는 (z² + 1)^{−3}(z − 1)^{−4}, 1/(1 − exp(z)), z/(1 − exp(z)) 등의 극과 제거가능 특이점과 그 위수를 구하게 한다. (1)은 유리함수의 극의 위수를 구한다는 점에서 첫째 함수와, (2)는 exp(z) − 1 의 영점 2πin 에서 생기는 극을 다룬다는 점에서 뒤의 두 함수와 같은 발상이고, 함수가 다르다. 9장 연습문제 ex_9_2(72–138줄)는 ∫_{C[0,3]} z² exp(1/z) dz(답 πi/3)를 구하게 하는데, 그 피적분함수는 (3)의 m = 2 인 경우와 같은 함수이고 확인 질문 '(3)에서 $m = 2$일 때 $c_0$, $c_1$, $c_2$는?' 이 그 함수의 로랑 계수를 묻는다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
고립 특이점, 제거가능 특이점, 극, 진성 특이점은 [[isolated-singularity|고립 특이점]], 극의 위수와 단순극은 [[pole-and-its-order|극과 극의 위수]], 한 점에서의 로랑 계수는 [[laurent-expansion-on-punctured-disk|구멍 뚫린 원판 위의 로랑 전개]], 주요부는 [[principal-part|주요부]]의 것이다. 복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 거듭제곱(음의 정수 지수는 $0$이 아닌 복소수에만)은 [[power-of-a-complex-number]]의 것이다. 열린 공 $B(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]], $\exp$는 [[complex-exponential-function|복소 지수함수]], $\pi$는 [[definition-of-pi|원주율]], 계승 $n!$은 [[factorial-from-zero]]의 것이다.

1. (유리함수의 두 극) $z$에서의 값이
   $$
   f(z) = \frac{z + 1}{z^2 (z - 2)}
   $$
   인 함수 $f : \mathbb{C} - \{0, 2\} \to \mathbb{C}$는 정칙함수이다.
   - (i) $G = \mathbb{C} - \{2\}$, $a = 0$으로 보면 $f$의 $0$에서의 로랑 계수는 $d_1 = -3/4$, $d_2 = -1/2$, $k \ge 3$에서 $d_k = 0$이다. 따라서 $0$은 $f$의 위수 $2$인 극이고, 주요부는 $z \ne 0$에서 $-3/(4z) - 1/(2z^2)$이다.
   - (ii) $G = \mathbb{C} - \{0\}$, $a = 2$로 보면 $f$의 $2$에서의 로랑 계수는 $d_1 = 3/4$, $k \ge 2$에서 $d_k = 0$이다. 따라서 $2$는 $f$의 단순극이고, 주요부는 $z \ne 2$에서 $3/(4(z - 2))$이다.
2. (지수함수에서 생기는 극) 정수 $n$마다 $a_n = 2\pi i n$, $G_n = B(a_n, \pi)$로 둔다. $G_n - \{a_n\}$의 모든 점 $z$에서 $z \ne 0$이고 $\exp(z) \ne 1$이며, $z$에서의 값이
   $$
   f(z) = \frac{1}{z\,(\exp(z) - 1)}
   $$
   인 함수 $f : G_n - \{a_n\} \to \mathbb{C}$는 정칙함수이다.
   - (i) $n = 0$이면 $0$은 $f$의 위수 $2$인 극이고, $0$에서의 로랑 계수는 $d_1 = -1/2$, $d_2 = 1$, $k \ge 3$에서 $d_k = 0$이다. 주요부는 $z \ne 0$에서 $1/z^2 - 1/(2z)$이다.
   - (ii) $n \ne 0$이면 $a_n$은 $f$의 단순극이고, $a_n$에서의 로랑 계수는 $d_1 = 1/(2\pi i n)$, $k \ge 2$에서 $d_k = 0$이다.
3. ($\exp(1/z)$에 거듭제곱을 곱한 함수) $m$이 $0$ 이상인 정수이면, $z$에서의 값이 $z^m \exp(1/z)$인 함수 $f_m : \mathbb{C} - \{0\} \to \mathbb{C}$는 정칙함수이고, $G = \mathbb{C}$, $a = 0$으로 볼 때 그 $0$에서의 로랑 계수는
   $$
   \begin{aligned}
   c_k &= \frac{1}{(m - k)!} \quad (0 \le k \le m), \\
   c_k &= 0 \quad (k > m), \\
   d_k &= \frac{1}{(k + m)!} \quad (k \ge 1)
   \end{aligned}
   $$
   이다. 따라서 모든 $m$에서 $0$은 $f_m$의 진성 특이점이다.
4. (**고립 특이점이 아닌 점**) $D = \{z \in \mathbb{C} - \{0\} : \exp(1/z) \ne 1\}$로 두면, $z$에서의 값이 $1/(\exp(1/z) - 1)$인 함수는 $D$ 위에서 정해진다. $0$이 아닌 모든 정수 $n$에서 $z_n = 1/(2\pi i n)$은 $0$이 아니고 $D$에 들지 않으며 $|z_n| = 1/(2\pi |n|)$이다. $0$을 원소로 갖는 열린집합 $G$ 가운데 $G - \{0\} \subseteq D$인 것은 없다. 따라서 이 함수를 열린집합에서 $0$을 뺀 집합 위의 정칙함수로 볼 수 없고, $0$은 이 함수의 고립 특이점이 아니다.
:::

:::english
1. (Two poles of a rational function) The function $f : \mathbb{C} - \{0, 2\} \to \mathbb{C}$ with value $f(z) = (z + 1)/(z^2 (z - 2))$ at $z$ is holomorphic.
   - (i) With $G = \mathbb{C} - \{2\}$ and $a = 0$, the Laurent coefficients of $f$ at $0$ are $d_1 = -3/4$, $d_2 = -1/2$, and $d_k = 0$ for $k \ge 3$. Hence $0$ is a pole of order $2$ of $f$, and its principal part is $-3/(4z) - 1/(2z^2)$ for $z \ne 0$.
   - (ii) With $G = \mathbb{C} - \{0\}$ and $a = 2$, the Laurent coefficients of $f$ at $2$ are $d_1 = 3/4$ and $d_k = 0$ for $k \ge 2$. Hence $2$ is a simple pole of $f$, and its principal part is $3/(4(z - 2))$ for $z \ne 2$.
2. (Poles coming from the exponential) For each integer $n$ let $a_n = 2\pi i n$ and $G_n = B(a_n, \pi)$. At every point $z$ of $G_n - \{a_n\}$ we have $z \ne 0$ and $\exp(z) \ne 1$, and the function $f : G_n - \{a_n\} \to \mathbb{C}$ with value $f(z) = 1/(z(\exp(z) - 1))$ at $z$ is holomorphic.
   - (i) If $n = 0$, then $0$ is a pole of order $2$ of $f$, with Laurent coefficients $d_1 = -1/2$, $d_2 = 1$, and $d_k = 0$ for $k \ge 3$ at $0$. The principal part is $1/z^2 - 1/(2z)$ for $z \ne 0$.
   - (ii) If $n \ne 0$, then $a_n$ is a simple pole of $f$, with Laurent coefficients $d_1 = 1/(2\pi i n)$ and $d_k = 0$ for $k \ge 2$ at $a_n$.
3. ($\exp(1/z)$ multiplied by a power) If $m$ is an integer with $m \ge 0$, then the function $f_m : \mathbb{C} - \{0\} \to \mathbb{C}$ with value $z^m \exp(1/z)$ at $z$ is holomorphic, and with $G = \mathbb{C}$, $a = 0$ its Laurent coefficients at $0$ are $c_k = 1/(m - k)!$ for $0 \le k \le m$, $c_k = 0$ for $k > m$, and $d_k = 1/(k + m)!$ for $k \ge 1$. Hence $0$ is an essential singularity of $f_m$ for every $m$.
4. (**A point that is not an isolated singularity**) Let $D = \{z \in \mathbb{C} - \{0\} : \exp(1/z) \ne 1\}$; the function with value $1/(\exp(1/z) - 1)$ at $z$ is defined on $D$. For every nonzero integer $n$, $z_n = 1/(2\pi i n)$ is nonzero, does not belong to $D$, and $|z_n| = 1/(2\pi |n|)$. There is no open set $G$ containing $0$ with $G - \{0\} \subseteq D$. Hence this function cannot be regarded as a holomorphic function on an open set minus $0$, and $0$ is not an isolated singularity of it.
:::

## 직관

[[laurent-classification-of-singularities|로랑 계수로 보는 특이점의 분류]]는 특이점을 판정하는 데 로랑 계수만 보면 된다고 말합니다. 그런데 로랑 계수를 원 위의 적분으로 계산하는 일은 드뭅니다. 이 항목의 예들은 계수를 다른 길로 얻습니다. (1)은 부분분수로 함수를 나눠 각 조각의 계수를 읽고, (2)는 $z - a$를 떼어 내는 리만 정리의 (2)로 함수를 $g/(z - a)^m$ 꼴로 쓴 뒤 $g$의 값과 미분계수에서 계수를 읽으며, (3)은 지수함수의 멱급수에 $1/z$를 넣고 계수의 첨자를 옮깁니다.

(3)은 진성 특이점이 거듭제곱을 곱해서는 없어지지 않는다는 것을 보여 줍니다. $z^m$을 곱하면 계수가 $m$칸 옮겨질 뿐이고, 음의 거듭제곱 쪽에는 여전히 $0$이 아닌 계수가 끝없이 남습니다.

(4)는 고립 특이점이라는 말의 전제가 무엇인지 보여 줍니다. 고립 특이점은 그 점 둘레의 작은 구멍 뚫린 원판 전체에서 함수가 정의되어 있을 때만 말합니다. $1/(\exp(1/z) - 1)$에서는 정의되지 않는 점 $1/(2\pi i n)$들이 $0$으로 모여들어, $0$ 둘레의 어떤 구멍 뚫린 원판도 정의역에 들어가지 않습니다.

## 증명

:::idea
(1)은 부분분수 분해를 확인하고 각 조각의 로랑 계수를 더합니다. (2)는 $\exp(z) - 1 = (z - a_n)\varphi_n(z)$로 떼어 내 $f = g/(z - a_n)^m$ 꼴을 얻습니다. (3)은 $\exp(1/z)$의 로랑 급수를 지수함수의 정의에서 바로 얻습니다. (4)는 아르키메데스 성질로 $0$에 얼마든지 가까운 $z_n$을 잡습니다.
:::

:::hint
(2)의 (i)에서 $d_1$은 $z^2 f$를 채운 함수 $g$의 $0$에서의 미분계수입니다. $\exp(z) - 1 = z\varphi_0(z)$를 두 번 미분해 $\varphi_0'(0) = 1/2$를 얻습니다.
:::

:::proof
아래에서 $\exp(0) = 1$이고([[complex-exponential-function|복소 지수함수]]의 (3)), $\exp(z) = 1$인 것은 정확히 $z \in 2\pi i \mathbb{Z}$일 때입니다([[complex-exponential-is-onto|복소 지수함수의 상]]의 (3)을 $z' = 0$으로).

**(1)의 증명.** $z \ne 0, 2$에서 통분하면
$$
\begin{aligned}
&-\frac{3}{4z} - \frac{1}{2z^2} + \frac{3}{4(z - 2)} \\
&\quad = \frac{-3z(z - 2) - 2(z - 2) + 3z^2}{4z^2(z - 2)} \\
&\quad = \frac{4z + 4}{4z^2(z - 2)} = f(z)
\end{aligned}
$$
입니다. $q(z) = -3/(4z) - 1/(2z^2)$인 $q : \mathbb{C} - \{0\} \to \mathbb{C}$와 $p(z) = 3/(4(z - 2))$인 $p : \mathbb{C} - \{2\} \to \mathbb{C}$는 [[complex-derivative-rules|복소 미분의 법칙]]의 (1), (3), (4)에 의해 정칙함수이고, $f$는 그 둘의 제한의 합이므로 정칙함수입니다.

(i) $q$의 $0$에서의 로랑 계수: 중심이 $0$이고 $c_k$가 모두 $0$이며 $d_1 = -3/4$, $d_2 = -1/2$, $k \ge 3$에서 $d_k = 0$인 로랑 급수는 $z \ne 0$에서 수렴하고 그 합이 $q(z)$입니다([[complex-series|복소 급수]]의 (4)와 (3)). 따라서 [[laurent-expansion-on-punctured-disk|구멍 뚫린 원판 위의 로랑 전개]]의 (6)($G = \mathbb{C}$, $R = 1$)에 의해 이것이 $q$의 $0$에서의 로랑 계수이고, 같은 항목의 (1)의 마지막 문장에 의해 $q|_{G - \{0\}}$의 것도 같습니다. $p$는 $G = \mathbb{C} - \{2\}$ 위의 정칙함수이므로 같은 항목의 (5)에 의해 $p|_{G - \{0\}}$의 $d_k$는 모두 $0$입니다. 같은 항목의 (7)로 더하면 $f$의 $0$에서의 로랑 계수의 $d_k$는 진술과 같습니다. $d_2 \ne 0$이고 $k > 2$에서 $d_k = 0$이므로 [[laurent-classification-of-singularities|로랑 계수로 보는 특이점의 분류]]의 (3)에 의해 $0$은 위수 $2$인 극이고, 주요부는 그 (3)의 (i)의 유한 합입니다.

(ii) 역할을 바꿉니다. $p$의 $2$에서의 로랑 계수는 $d_1 = 3/4$이고 나머지 $d_k$가 $0$이며(같은 이유), $q$는 $G = \mathbb{C} - \{0\}$ 위의 정칙함수라 $2$에서의 $d_k$가 모두 $0$입니다. 더하면 $d_1 = 3/4$, $k \ge 2$에서 $d_k = 0$이고, 분류의 (3)에서 $m = 1$로 단순극입니다.

**(2)의 준비.** $G_n$은 열린집합이고([[open-ball-is-open|열린 공은 열린집합]]의 (1)) $a_n \in G_n$입니다. $j \ne n$인 정수 $j$에서 $|a_j - a_n| = 2\pi |j - n| \ge 2\pi > \pi$이므로 $a_j \notin G_n$입니다. 따라서 $G_n$에서 $\exp(z) = 1$인 점은 $a_n$뿐입니다. $n \ne 0$이면 $|0 - a_n| = 2\pi |n| > \pi$이므로 $0 \notin G_n$이고, $n = 0$이면 $a_0 = 0$입니다. 어느 쪽이든 $G_n - \{a_n\}$의 점 $z$에서 $z \ne 0$이고 $\exp(z) \ne 1$이므로 $z(\exp(z) - 1) \ne 0$이고, $f$는 복소 미분의 법칙의 (2), (3)과 [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1)에 의해 정칙함수입니다.

$h : G_n \to \mathbb{C}$를 $h(z) = \exp(z) - 1$로 정하면 $h$는 정칙이고 $h(a_n) = 0$, $h'(a_n) = \exp(a_n) = 1$입니다. [[riemann-removable-singularity-theorem|리만 제거가능 특이점 정리]]의 (2)에 의해 정칙함수 $\varphi_n : G_n \to \mathbb{C}$가 있어 $G_n$에서 $h(z) = (z - a_n)\varphi_n(z)$이고 $\varphi_n(a_n) = 1$입니다. $z \in G_n - \{a_n\}$이면 $h(z) \ne 0$이므로 $\varphi_n(z) \ne 0$이고, 따라서 $\varphi_n$은 $G_n$의 어느 점에서도 $0$이 아닙니다.

**(2)의 (i)의 증명.** $n = 0$이면 $G_0 - \{0\}$에서 $f(z) = 1/(z^2 \varphi_0(z))$입니다. $g = 1/\varphi_0 : G_0 \to \mathbb{C}$는 복소 미분의 법칙의 (3)의 (iii)에 의해 정칙함수이고 $g(0) = 1 \ne 0$이며 $G_0 - \{0\}$에서 $f(z) = g(z)/z^2$이므로, [[pole-and-its-order|극과 극의 위수]]의 (1)에 의해 $0$은 위수 $2$인 극이고 $g$는 $z^2 f$를 채운 함수입니다. 분류의 (3)에 의해 $k \ge 3$에서 $d_k = 0$이고 $d_2 = g(0) = 1$입니다.

$d_1$을 구합니다. 구멍 뚫린 원판 위의 로랑 전개의 (4)의 (i)($m = 2$)에 의해 $z^2 f$의 $0$에서의 로랑 계수 $c'_1$은 $d_{2-1} = d_1$입니다. 한편 $z^2 f$는 $G_0$ 위의 정칙함수 $g$를 제한한 것이므로 같은 항목의 (5)에 의해 $c'_1$은 $g$의 멱급수 전개의 계수이고, [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 도함수와 코시 어림]]의 (2)에 의해 $c'_1 = g'(0)$입니다. 복소 미분의 법칙의 (3)의 (iii)에 의해 $g'(0) = -\varphi_0'(0)/\varphi_0(0)^2 = -\varphi_0'(0)$입니다.

$\varphi_0'(0)$을 구합니다. $G_0$에서 $h(z) = z\varphi_0(z)$이고, 곱의 법칙(복소 미분의 법칙의 (2))과 [[complex-derivative|복소 미분]]의 (5)에 의해 $h'(z) = \varphi_0(z) + z\varphi_0'(z)$입니다. 정칙함수의 도함수와 코시 어림의 (1)에 의해 $\varphi_0'$도 정칙이므로 다시 미분하면 $h''(z) = 2\varphi_0'(z) + z\varphi_0''(z)$이고, $h'' = \exp$(복소 지수함수의 도함수의 (1)을 두 번)이므로 $1 = h''(0) = 2\varphi_0'(0)$입니다. 따라서 $\varphi_0'(0) = 1/2$이고 $d_1 = g'(0) = -1/2$입니다. 주요부는 분류의 (3)의 (i)에 의해 $1/z^2 - 1/(2z)$입니다.

**(2)의 (ii)의 증명.** $n \ne 0$이면 $0 \notin G_n$이므로 $\psi(z) = z\varphi_n(z)$인 $\psi : G_n \to \mathbb{C}$는 정칙이고 $G_n$의 어느 점에서도 $0$이 아닙니다. $g = 1/\psi : G_n \to \mathbb{C}$는 정칙이고 $g(a_n) = 1/(a_n \cdot 1) = 1/(2\pi i n) \ne 0$이며, $G_n - \{a_n\}$에서 $f(z) = g(z)/(z - a_n)$입니다. 극과 극의 위수의 (1)에 의해 $a_n$은 단순극이고, 분류의 (3)에 의해 $k \ge 2$에서 $d_k = 0$이며 $d_1 = g(a_n) = 1/(2\pi i n)$입니다.

**(3)의 증명.** $z$에서의 값이 $1/z$인 함수 $\mathbb{C} - \{0\} \to \mathbb{C}$는 정칙이고(복소 미분의 법칙의 (4)의 (ii)), $\exp$는 정함수이므로 연쇄법칙(같은 법칙의 (5))과 곱의 법칙에 의해 $f_m$은 정칙함수입니다.

먼저 $m = 0$, 곧 $\exp(1/z)$의 로랑 계수를 봅니다. 중심이 $0$이고 $c_0 = 1$, $k \ge 1$에서 $c_k = 0$, 모든 자연수 $k$에서 $d_k = (k!)^{-1}$인 로랑 급수를 생각합니다. $z \ne 0$이면 멱급수 부분은 복소 급수의 (4)와 (3)에 의해 수렴하고 합이 $1$입니다. [[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)의 (ii)에 의해 $d_k z^{-k} = (z^{-1})^k / k!$이고, 복소 지수함수의 정의와 복소 급수의 (4)에 의해 $k$번째 항이 $(z^{-1})^k / k!$인 급수는 수렴하며 합이 $\exp(z^{-1}) - 1$입니다. 따라서 이 로랑 급수는 $\mathbb{C} - \{0\}$의 모든 점에서 수렴하고 합이 $1 + (\exp(1/z) - 1) = \exp(1/z)$이므로, 구멍 뚫린 원판 위의 로랑 전개의 (6)에 의해 이것이 $f_0$의 $0$에서의 로랑 계수입니다.

$m \ge 1$이면 구멍 뚫린 원판 위의 로랑 전개의 (4)의 (i)에 의해 $f_m$의 로랑 계수는 $k \ge m$에서 $c_{k-m}$(곧 $k = m$에서 $1 = 1/0!$, $k > m$에서 $0$), $0 \le k < m$에서 $d_{m-k} = 1/(m - k)!$, 모든 자연수 $k$에서 $d_{k+m} = 1/(k + m)!$입니다. $m = 0$에서도 이 식이 위의 계산과 같습니다. 계승은 양의 정수이므로 모든 $d_k$가 $0$이 아니고, 자연수 $K$가 주어지면 $k = K + 1$에서 $d_k \ne 0$이므로 분류의 (4)에 의해 $0$은 $f_m$의 진성 특이점입니다.

**(4)의 증명.** $n$이 $0$이 아닌 정수이면 $2\pi i n \ne 0$이므로 $z_n = (2\pi i n)^{-1}$은 $0$이 아니고 $1/z_n = 2\pi i n \in 2\pi i\mathbb{Z}$이므로 $\exp(1/z_n) = 1$, 곧 $z_n \notin D$입니다. [[modulus-of-complex-number|절댓값]]의 (3), (4), (5)에 의해 $|z_n| = 1/(2\pi |n|)$입니다.

$G$가 $0$을 원소로 갖는 열린집합이라 하면 어떤 양의 실수 $r$에서 $B(0, r) \subseteq G$입니다. [[archimedean-property|아르키메데스 성질]]의 (3)을 $\varepsilon = 2\pi r$로 쓰면 $1/n < 2\pi r$인 자연수 $n$이 있고, 그러면 $|z_n| = 1/(2\pi n) < r$이므로 $z_n \in B(0, r) - \{0\} \subseteq G - \{0\}$이지만 $z_n \notin D$입니다. 따라서 $G - \{0\} \subseteq D$일 수 없습니다. 고립 특이점은 열린집합 $G$와 $G - \{0\}$ 위의 정칙함수에 대해 정의되므로, $0$은 이 함수의 고립 특이점이 아닙니다.
:::

## 예시와 반례

:::example[$(z + 1)/(z^2(z - 2))$를 채우는 값]
(1)의 (i)에서 $z^2 f$를 $0$에서 채운 함수의 값은 [[laurent-classification-of-singularities|로랑 계수로 보는 특이점의 분류]]의 (3)의 (ii)에 의해 $d_2 = -1/2$입니다. 실제로 $z \ne 0, 2$에서 $z^2 f(z) = (z + 1)/(z - 2)$이고 이 함수는 $\mathbb{C} - \{2\}$에서 정칙이며 $0$에서의 값이 $1/(-2) = -1/2$입니다. (1)의 (ii)에서 $(z - 2) f$를 채운 함수의 값은 $d_1 = 3/4$이고, $(z + 1)/z^2$의 $2$에서의 값 $3/4$과 같습니다.
:::

:::counterexample[$\exp(1/z)$에 $z^m$을 곱해도 메워지지 않는다]
극은 충분히 큰 거듭제곱 $(z - a)^m$을 곱하면 메워지지만, (3)의 $\exp(1/z)$는 어떤 $z^m$을 곱해도 진성 특이점으로 남습니다. $f_m$의 $d_k = 1/(k + m)!$은 $m$이 커질수록 작아지지만 $0$이 되지는 않습니다. 메워지는지는 계수의 크기가 아니라 $0$이 아닌 $d_k$가 끝없이 있는지로 정해집니다.
:::

## 확인 질문

:::check[(2)의 (ii)에서 $n = 1$일 때 $(z - 2\pi i) f$를 $2\pi i$에서 채운 함수의 값은?]
$1/(2\pi i)$입니다. (2)의 (ii)에 의해 $d_1 = 1/(2\pi i)$이고, 분류의 (3)의 (ii)에 의해 단순극에서 $(z - a) f$를 채운 함수의 $a$에서의 값은 $d_1$입니다.
:::

:::check[(3)에서 $m = 2$일 때 $c_0$, $c_1$, $c_2$는?]
$c_0 = 1/2! = 1/2$, $c_1 = 1/1! = 1$, $c_2 = 1/0! = 1$입니다. 곧 $z^2 \exp(1/z)$의 멱급수 부분은 $1/2 + z + z^2$입니다.
:::
