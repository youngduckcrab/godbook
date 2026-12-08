---
title: 로그 도함수의 유수
title_en: Residues of Logarithmic Derivatives
aliases: [로그 도함수, f′/f 의 유수, logarithmic derivative]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "정칙함수 f 의 중복도 m 인 영점 a 에서 f′/f 는 a 근처의 구멍 뚫린 원판 위의 정칙함수이고, 정칙함수 g 를 g(a) ≠ 0 이며 f = (z − a)^m g 인 것으로 잡으면 f′/f = m/(z − a) + g′/g 이다. 따라서 정칙함수 h 에 대하여 h f′/f 의 a 에서의 유수는 m h(a) 이다. a 가 F 의 위수 m 인 극이면 F′/F = −m/(z − a) + g′/g 이고 h F′/F 의 유수는 −m h(a) 이다."
requires: [residue, computing-residues, isolated-singularity, pole-and-its-order, zeros-of-holomorphic-functions, complex-number, complex-field, power-of-a-complex-number, complex-plane-as-metric-space, open-ball, open-ball-is-open, open-set-in-metric-space, limit-of-complex-function, complex-derivative, complex-derivative-rules, holomorphic-derivatives-and-cauchy-estimates, primitive-and-path-integral, complex-exponential-function, derivative-of-complex-exponential, addition-law-of-complex-exponential]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.4절 Counting zeros and poles, 5.4.1 소절, Theorem 5.4.1 의 증명 (p.137); 증명 뒤 문단과 Exercise 5.4.5, 5.4.6 (p.138)"
    checked: original
    note: "출처 Theorem 5.4.1(편각 원리)의 증명(p.137)은 h f′/f 가 f 의 영점과 극에서 고립 특이점을 갖는다고 적고, 중복도 m 인 영점이나 위수 m 인 극(출처는 '위수 −m 인 극'이라 적어 두 경우를 한 번에 다룬다)을 원점으로 옮겨 f(z) = z^m F(z), F(0) ≠ 0, h(z) = h(0) + zH(z) 로 쓴 뒤 h f′/f = m h(0)/z + (0 근처에서 정칙인 것) 을 계산해 Res(h f′/f; 0) = m h(0) 을 얻는다. 이 항목의 (1)과 (2)가 그 계산을 영점과 극으로 나누어 진술한 것이고, 유수는 h 를 h(0) + zH 로 나누는 대신 m h(z)/(z − a) 의 유수를 유수의 계산 (1)로 읽는다. 출처는 원점으로 옮기는 것을 'without loss of generality' 로 적는다. 이 항목은 a 를 그대로 두고 쓴다. 출처는 증명 뒤 문단(p.138)에서 Γ 안의 영점 z_1, …, z_n 에 대해 (2πi)^{−1}∫_Γ z^k f′/f dz = z_1^k + ⋯ + z_n^k 로 영점의 거듭제곱합을 구한다고 적고, Exercise 5.4.5 와 5.4.6 a)(p.138)가 그것을 쓴다. 예시 '거듭제곱합을 세는 h' 는 k = 1 인 그 계산의 유수 부분이다."
  - ref: beck-first-course-complex-analysis
    loc: "The Argument Principle 절, 로그 도함수와 식 logderzeros, logderpoles, source/sec_argprinc.ptx:28–85; 9장 연습문제 ex_logderpoles 와 그 다음 연습문제, source/exercises-chap9.ptx:378–405"
    checked: original
    note: "출처(28–39줄)는 f′/f 를 로그 도함수(logarithmic derivative)라 부르고, (fg)′/(fg) = f′/f + g′/g 를 적은 뒤(40–47줄), f 가 영역 G 에서 중복도 n_1, …, n_j 인 유한 개의 영점 z_1, …, z_j 를 가지면 f = (z − z_1)^{n_1} ⋯ (z − z_j)^{n_j} g(g 는 0 이 아님)로 써서 식 logderzeros, f′/f = n_1/(z − z_1) + ⋯ + n_j/(z − z_j) + g′/g 를 얻는다(48–68줄). 이 항목의 (1)의 (ii)는 영점 하나에서의 같은 식이다. 극에 대한 식 logderpoles(69–85줄), f′/f = −m_1/(z − p_1) − ⋯ + g′/g 의 증명은 연습문제 ex_logderpoles(exercises-chap9.ptx:378–384)로 남기고, 이 항목의 (2)의 (ii)가 극 하나에서의 같은 식이다. 그 다음 연습문제(385–405줄)는 g f′/f 의 적분이 경로 안의 영점에서의 g 의 값의 합에서 극에서의 값의 합을 뺀 것의 2πi 배라는 것을 묻는다. 이 항목의 (1)의 (iii)과 (2)의 (iii)이 그 유수 부분이다. 예시 '거듭제곱합을 세는 h' 는 이 연습문제와 같은 발상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
영점, 영점의 분류 (가)와 (나), 영점의 중복도는 [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 것이고, 고립 특이점은 [[isolated-singularity|고립 특이점]], 극과 극의 위수는 [[pole-and-its-order|극과 극의 위수]], 유수 $\operatorname{Res}$는 [[residue|유수]]의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산은 [[complex-field]], 거듭제곱(음의 정수 지수는 $0$이 아닌 복소수에만)은 [[power-of-a-complex-number]]의 것이다. $\mathbb{C}$의 거리와 열린 공 $B(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다. 정칙함수와 도함수 $f'$은 [[complex-derivative|복소 미분]]의 것이다.

아래에서 $G$는 $(\mathbb{C}, d)$의 열린집합이고 $a \in G$이며, $h : G \to \mathbb{C}$는 정칙함수이다. 정칙함수의 도함수는 [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 도함수와 코시 부등식]]의 (1)에 의해 정칙함수이다.

1. (**영점**) $f : G \to \mathbb{C}$가 정칙함수이고 $a$가 $f$의 영점이며 (나)가 성립하고 그 중복도가 $m$이라 하자. (나)의 정칙함수를 $g : G \to \mathbb{C}$라 하자. 곧 $g(a) \ne 0$이고 $G$의 모든 $z$에서 $f(z) = (z - a)^m g(z)$이다.
   - (i) 실수 $r > 0$이 있어 $B(a, r) \subseteq G$이고 $0 < |z - a| < r$인 모든 복소수 $z$에서 $f(z) \ne 0$이다.
   - (ii) $U$가 열린집합이고 $a \in U \subseteq G$이며 $U - \{a\}$의 모든 점에서 $f$가 $0$이 아니라 하자((i)의 $B(a, r)$가 그런 $U$이다). 그러면 $U$의 모든 점에서 $g$는 $0$이 아니고, $U - \{a\}$의 모든 $z$에서
     $$
     \frac{f'(z)}{f(z)} = \frac{m}{z - a} + \frac{g'(z)}{g(z)}
     $$
     이다.
   - (iii) (ii)의 $U$에 대하여 $z$에서의 값이 $h(z) f'(z)/f(z)$인 함수 $U - \{a\} \to \mathbb{C}$는 정칙함수이고(따라서 $a$는 그 고립 특이점이고)
     $$
     \operatorname{Res}\Bigl(\frac{h f'}{f}, a\Bigr) = m\,h(a)
     $$
     이다. 여기서 왼쪽의 $h f'/f$는 그 함수 $U - \{a\} \to \mathbb{C}$이다. 특히 $h$가 값이 $1$인 상수함수이면 $\operatorname{Res}(f'/f, a) = m$이다.
2. (**극**) $F : G - \{a\} \to \mathbb{C}$가 정칙함수이고 $a$가 $F$의 위수 $m$인 극이라 하자. [[pole-and-its-order|극과 극의 위수]]의 (1)의 정칙함수를 $g : G \to \mathbb{C}$라 하자. 곧 $g(a) \ne 0$이고 $G - \{a\}$의 모든 $z$에서 $F(z) = g(z)/(z - a)^m$이다.
   - (i) 실수 $r > 0$이 있어 $B(a, r) \subseteq G$이고 $0 < |z - a| < r$인 모든 복소수 $z$에서 $F(z) \ne 0$이다.
   - (ii) $U$가 열린집합이고 $a \in U \subseteq G$이며 $U - \{a\}$의 모든 점에서 $F$가 $0$이 아니라 하자. 그러면 $U$의 모든 점에서 $g$는 $0$이 아니고, $U - \{a\}$의 모든 $z$에서
     $$
     \frac{F'(z)}{F(z)} = -\frac{m}{z - a} + \frac{g'(z)}{g(z)}
     $$
     이다.
   - (iii) (ii)의 $U$에 대하여 $z$에서의 값이 $h(z) F'(z)/F(z)$인 함수 $U - \{a\} \to \mathbb{C}$는 정칙함수이고
     $$
     \operatorname{Res}\Bigl(\frac{h F'}{F}, a\Bigr) = -m\,h(a)
     $$
     이다. 특히 $\operatorname{Res}(F'/F, a) = -m$이다.
:::

:::english
Zeros, the classification (a) and (b) of zeros, and the multiplicity of a zero are those of the entry on zeros of holomorphic functions; isolated singularities are those of the entry on isolated singularities, poles and their orders those of the entry on poles and their orders, and residues $\operatorname{Res}$ those of the entry on residues. Complex numbers are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ those of the entry on the field of complex numbers, and powers (negative integer exponents only for nonzero complex numbers) those of the entry on powers of a complex number. The metric of $\mathbb{C}$ and open balls $B(a, r)$ are those of the entry on the metric of the complex plane, and open sets are those of the entry on open sets in a metric space, in $(\mathbb{C}, d)$. Holomorphic functions and derivatives $f'$ are those of the entry on the complex derivative.

Below, $G$ is an open set of $(\mathbb{C}, d)$, $a \in G$, and $h : G \to \mathbb{C}$ is a holomorphic function. By (1) of the entry on derivatives of holomorphic functions and the Cauchy estimates, the derivative of a holomorphic function is holomorphic.

1. (**Zeros**) Let $f : G \to \mathbb{C}$ be a holomorphic function, $a$ a zero of $f$ at which (b) holds with multiplicity $m$, and $g : G \to \mathbb{C}$ the holomorphic function of (b); that is, $g(a) \ne 0$ and $f(z) = (z - a)^m g(z)$ for all $z$ in $G$.
   - (i) There is a real $r > 0$ with $B(a, r) \subseteq G$ such that $f(z) \ne 0$ for all complex $z$ with $0 < |z - a| < r$.
   - (ii) Let $U$ be an open set with $a \in U \subseteq G$ such that $f$ is nonzero at every point of $U - \{a\}$ (the ball $B(a, r)$ of (i) is such a $U$). Then $g$ is nonzero at every point of $U$, and for all $z$ in $U - \{a\}$
     $$
     \frac{f'(z)}{f(z)} = \frac{m}{z - a} + \frac{g'(z)}{g(z)}.
     $$
   - (iii) For $U$ as in (ii), the function $U - \{a\} \to \mathbb{C}$ whose value at $z$ is $h(z) f'(z)/f(z)$ is holomorphic (so $a$ is its isolated singularity) and
     $$
     \operatorname{Res}\Bigl(\frac{h f'}{f}, a\Bigr) = m\,h(a),
     $$
     where $h f'/f$ on the left denotes that function $U - \{a\} \to \mathbb{C}$. In particular, if $h$ is the constant function $1$, then $\operatorname{Res}(f'/f, a) = m$.
2. (**Poles**) Let $F : G - \{a\} \to \mathbb{C}$ be a holomorphic function with $a$ as a pole of order $m$, and let $g : G \to \mathbb{C}$ be the holomorphic function of (1) of the entry on poles and their orders; that is, $g(a) \ne 0$ and $F(z) = g(z)/(z - a)^m$ for all $z$ in $G - \{a\}$.
   - (i) There is a real $r > 0$ with $B(a, r) \subseteq G$ such that $F(z) \ne 0$ for all complex $z$ with $0 < |z - a| < r$.
   - (ii) Let $U$ be an open set with $a \in U \subseteq G$ such that $F$ is nonzero at every point of $U - \{a\}$. Then $g$ is nonzero at every point of $U$, and for all $z$ in $U - \{a\}$
     $$
     \frac{F'(z)}{F(z)} = -\frac{m}{z - a} + \frac{g'(z)}{g(z)}.
     $$
   - (iii) For $U$ as in (ii), the function $U - \{a\} \to \mathbb{C}$ whose value at $z$ is $h(z) F'(z)/F(z)$ is holomorphic and
     $$
     \operatorname{Res}\Bigl(\frac{h F'}{F}, a\Bigr) = -m\,h(a).
     $$
     In particular $\operatorname{Res}(F'/F, a) = -m$.
:::

## 직관

$f'/f$는 $\log f$를 미분한 것처럼 행동하므로 로그 도함수라고 부릅니다. 로그가 곱을 합으로 바꾸듯, $f = (z - a)^m g$이면 $f'/f$는 $(z - a)^m$의 몫 $m/(z - a)$와 $g$의 몫 $g'/g$의 합이 됩니다. $g$는 $a$ 근처에서 $0$이 아니므로 $g'/g$는 $a$에서 정칙이고, 유수에 기여하는 것은 $m/(z - a)$뿐입니다. 그래서 영점의 중복도가 유수로 나타납니다. 정칙함수 $h$를 곱하면 $m h(z)/(z - a)$의 유수인 $m h(a)$가 나옵니다.

극에서는 $(z - a)^m$ 대신 $(z - a)^{-m}$이 있으므로 같은 계산에서 부호만 바뀌어 $-m$이 됩니다. 그래서 유수 정리와 함께 쓰면, 닫힌 경로 위의 $f'/f$의 적분을 영점의 중복도와 극의 위수로 계산할 수 있습니다.

$f$가 $a$에서 $0$이 아니면 $f'/f$는 $a$ 근처에서 정칙이므로 유수는 $0$입니다. 영점이나 극이 아닌 점은 유수에 아무것도 남기지 않습니다.

## 증명

:::idea
$f = (z - a)^m g$를 곱의 법칙으로 미분해 $f$로 나누면 (1)의 (ii)의 식이 나옵니다. 그 식에 $h$를 곱하면 $m h(z)/(z - a)$와 $a$를 포함한 열린집합 위의 정칙함수 $h g'/g$의 합이므로, 앞의 것의 유수 $m h(a)$만 남습니다. 극에서는 $F = g \cdot (z - a)^{-m}$으로 같은 계산을 합니다.
:::

:::hint
$(z - a)^m$의 도함수가 $m(z - a)^{m-1}$이라는 것은, $(z - a)^{m-1}$의 원시함수가 $(z - a)^m/m$이라는 것에서 나옵니다.
:::

:::proof
먼저 두 거듭제곱의 도함수를 봅니다. 정수 $k$에 대하여 $k \ge 0$이면 $D_k = \mathbb{C}$, $k < 0$이면 $D_k = \mathbb{C} - \{a\}$로 두면, [[primitive-and-path-integral|원시함수와 경로 적분]]의 (4)의 (ii)에 의해 $k \ne -1$일 때 $z$에서의 값이 $(z - a)^{k+1}(k + 1)^{-1}$인 함수는 $D_k$ 위에서 $(z - a)^k$의 복소 원시함수입니다. 상수배(복소 미분의 법칙의 (1))를 함께 쓰면 다음을 얻습니다.

- $k = m - 1 \ge 0$이면, $z$에서의 값이 $(z - a)^m$인 함수 $\mathbb{C} \to \mathbb{C}$는 정칙이고 그 도함수의 $z$에서의 값은 $m(z - a)^{m-1}$입니다.
- $k = -m - 1 \le -2$이면, $z$에서의 값이 $(z - a)^{-m}$인 함수 $\mathbb{C} - \{a\} \to \mathbb{C}$는 정칙이고 그 도함수의 $z$에서의 값은 $-m(z - a)^{-m-1}$입니다.

**(1)의 증명.** (i) [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (2)입니다.

(ii) $z \in U - \{a\}$이면 $f(z) = (z - a)^m g(z) \ne 0$이므로 $g(z) \ne 0$이고, $g(a) \ne 0$이므로 $g$는 $U$의 어느 점에서도 $0$이 아닙니다. [[complex-derivative-rules|복소 미분의 법칙]]의 (2)(곱의 법칙)와 위의 첫째 사실에 의해 $G$의 모든 $z$에서
$$
\begin{aligned}
f'(z) &= m(z - a)^{m-1} g(z) \\
&\quad + (z - a)^m g'(z)
\end{aligned}
$$
입니다. $z \in U - \{a\}$이면 $(z - a)^m \ne 0$이고 $g(z) \ne 0$이므로 $f(z) = (z - a)^m g(z)$로 나누면, $(z - a)^{m-1}/(z - a)^m = (z - a)^{-1}$([[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)의 (ii))에 의해
$$
\frac{f'(z)}{f(z)} = \frac{m}{z - a} + \frac{g'(z)}{g(z)}
$$
입니다.

(iii) $U$는 열린집합이고 $h|_U$, $g|_U$, $g'|_U$는 정칙이며([[complex-derivative|복소 미분]]의 (4)의 (i)과 정칙함수의 도함수와 코시 부등식의 (1)) $g|_U$는 $0$이 아니므로, 복소 미분의 법칙의 (2)와 (3)의 (iii)에 의해 $z \in U$에서의 값이 $q(z) = h(z) g'(z)/g(z)$인 함수 $q : U \to \mathbb{C}$는 정칙함수입니다. 또 $z \in U$에서의 값이 $m\,h(z)$인 함수 $U \to \mathbb{C}$는 정칙이므로, $z \in U - \{a\}$에서의 값이 $m\,h(z)/(z - a)$인 함수 $p : U - \{a\} \to \mathbb{C}$는 정칙함수입니다(그것과 $z$에서의 값이 $(z - a)^{-1}$인 정칙함수의 제한의 곱입니다. 원시함수와 경로 적분의 (4)의 (i)). (ii)에 의해 $U - \{a\}$의 모든 $z$에서
$$
\frac{h(z) f'(z)}{f(z)} = p(z) + q(z)
$$
이므로 $h f'/f = p + q|_{U - \{a\}}$는 정칙함수입니다. $U - \{a\}$는 열린집합이므로([[isolated-singularity|고립 특이점]]의 (1)) $a$는 그 고립 특이점입니다. [[computing-residues|유수의 계산]]의 (1)을 $G = U$와 정칙함수 $m\,h|_U$, 그 항목의 지수 $1$로 쓰면 $\operatorname{Res}(p, a) = m\,h(a)$입니다. [[isolated-singularity|고립 특이점]]의 (4)의 (i)에 의해 $a$는 $q|_{U - \{a\}}$의 제거가능 특이점이므로, [[residue|유수]]의 (4)의 (ii)에 의해
$$
\operatorname{Res}\Bigl(\frac{h f'}{f}, a\Bigr) = \operatorname{Res}(p, a) = m\,h(a)
$$
입니다.

**(2)의 증명.** (i) [[pole-and-its-order|극과 극의 위수]]의 (3)의 (iii)입니다.

(ii) $z \in U - \{a\}$이면 $F(z) = g(z)/(z - a)^m \ne 0$이므로 $g(z) \ne 0$이고, $g(a) \ne 0$이므로 $g$는 $U$의 어느 점에서도 $0$이 아닙니다. $G - \{a\}$에서 $F(z) = g(z)(z - a)^{-m}$이므로, 곱의 법칙과 위의 둘째 사실에 의해 $G - \{a\}$의 모든 $z$에서
$$
\begin{aligned}
F'(z) &= g'(z)(z - a)^{-m} \\
&\quad - m\,g(z)(z - a)^{-m-1}
\end{aligned}
$$
입니다(정칙함수 $g$의 제한과 $(z - a)^{-m}$의 함수의 제한은 [[complex-derivative|복소 미분]]의 (4)의 (i)에 의해 같은 도함수를 갖습니다). $z \in U - \{a\}$에서 $F(z) = g(z)(z - a)^{-m} \ne 0$으로 나누면 $(z - a)^{-m-1}/(z - a)^{-m} = (z - a)^{-1}$이므로(복소수의 거듭제곱의 (3)의 (ii))
$$
\frac{F'(z)}{F(z)} = \frac{g'(z)}{g(z)} - \frac{m}{z - a}
$$
입니다.

(iii) (1)의 (iii)의 증명을 (2)의 (ii)의 식으로 그대로 따라가면 됩니다. $q$는 같은 식으로 정한 $U$ 위의 정칙함수이고, $p$의 $z$에서의 값은 $-m\,h(z)/(z - a)$이며, 유수의 계산의 (1)에 의해 $\operatorname{Res}(p, a) = -m\,h(a)$입니다.
:::

## 예시와 반례

:::example[$z^3\exp(z)$의 로그 도함수]
$f(z) = z^3 \exp(z)$로 두면 $f$는 정함수이고, $g = \exp$는 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (2)에 의해 어디서도 $0$이 아니므로 $0$은 중복도 $3$인 영점이고, $f$는 $\mathbb{C} - \{0\}$에서 $0$이 아닙니다. [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1)에 의해 $g'/g = 1$이므로 (1)의 (ii)를 $U = \mathbb{C}$로 쓰면 $\mathbb{C} - \{0\}$에서
$$
\frac{f'(z)}{f(z)} = \frac{3}{z} + 1
$$
이고, $\operatorname{Res}(f'/f, 0) = 3$입니다. 직접 미분해도 $f'(z) = 3z^2\exp(z) + z^3\exp(z)$이므로 같은 식이 나옵니다.
:::

:::example[거듭제곱합을 세는 h]
$f(z) = (z - 1)^2 (z + 1)$은 정함수이고, $1$은 중복도 $2$인 영점($g(z) = z + 1$, $g(1) = 2$), $-1$은 중복도 $1$인 영점($g(z) = (z - 1)^2$, $g(-1) = 4$)입니다. $h(z) = z$로 두면 (1)의 (iii)에 의해
$$
\begin{aligned}
\operatorname{Res}\Bigl(\frac{h f'}{f}, 1\Bigr) &= 2 \cdot 1 = 2, \\
\operatorname{Res}\Bigl(\frac{h f'}{f}, -1\Bigr) &= 1 \cdot (-1) = -1
\end{aligned}
$$
입니다. 두 유수의 합 $1$은 중복도를 세어 늘어놓은 영점 $1, 1, -1$의 합과 같습니다. 각 영점의 $U$로는 $f$가 그 영점 밖에서 $0$이 아닌 원판, 예컨대 $B(1, 1)$과 $B(-1, 1)$을 씁니다.
:::

:::counterexample[극에서는 부호가 바뀐다]
$F(z) = 1/z^2$인 $F : \mathbb{C} - \{0\} \to \mathbb{C}$는 $g$가 값이 $1$인 상수함수인 위수 $2$인 극을 $0$에 갖습니다. (2)의 (ii)에 의해 $F'(z)/F(z) = -2/z$이고 $\operatorname{Res}(F'/F, 0) = -2$입니다. 실제로 $F'(z) = -2z^{-3}$이고 $F'(z)/F(z) = -2z^{-3} \cdot z^2 = -2z^{-1}$입니다. 영점에서처럼 $+2$가 되지 않습니다.
:::

## 확인 질문

:::check[(1)의 가정에서 (나) 대신 (가)가 성립하면 $f'/f$를 $a$ 근처에서 정의할 수 있는가?]
없습니다. (가)이면 어떤 $r > 0$에서 $B(a, r)$의 모든 점에서 $f = 0$이므로, $a$를 포함하는 열린집합 $U$를 어떻게 잡아도 $a$는 $U$의 집적점이므로 $z \in U$이고 $z \ne a$이며 $|z - a| < r$인 $z$가 있습니다([[limit-of-complex-function|복소함수의 극한]]의 (1)의 (ii)의 마지막 문장과 (i)). 그 $z$는 $B(a, r)$의 점이라 $f(z) = 0$이므로 $f'/f$가 정의되지 않습니다. 그래서 (1)은 (나)를 가정합니다.
:::

:::check[$h(a) = 0$이면 (1)의 (iii)의 유수는 무엇이고, 그것은 $a$가 영점이 아니라는 뜻인가?]
유수는 $m\,h(a) = 0$입니다. 그러나 $a$는 여전히 $f$의 중복도 $m$인 영점입니다. 유수가 $0$인 것은 $h$가 $a$에서 $0$이라 $m\,h(z)/(z - a)$의 몫이 사라지기 때문이고, 영점이 없어진 것이 아닙니다. 예컨대 $f(z) = z$, $h(z) = z$이면 $h f'/f$는 $\mathbb{C} - \{0\}$에서 값이 $1$인 상수함수입니다.
:::
