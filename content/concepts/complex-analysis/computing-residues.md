---
title: 유수의 계산
title_en: Computing Residues
aliases: [유수 구하기, 단순극의 유수, computing residues, residue at a simple pole]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "정칙함수 g 와 자연수 m 으로 f = g/(z − a)^m 이면 a 에서의 유수는 g^(m−1)(a)/(m − 1)! 이다. 그래서 (z − a)^m f 가 a 에서 메워지면, 곧 a 가 제거가능 특이점이거나 위수가 m 이하인 극이면, 유수는 (z − a)^m f 의 (m − 1)계 도함수의 a 에서의 극한을 (m − 1)! 로 나눈 값이고, 단순극의 유수는 (z − a)f 의 극한이다. h, q 가 정칙이고 a 가 q 의 영점이며 q′(a) ≠ 0 이면 h/q 의 a 에서의 유수는 h(a)/q′(a) 이다."
requires: [residue, isolated-singularity, pole-and-its-order, riemann-removable-singularity-theorem, factorial-from-zero, complex-number, complex-field, power-of-a-complex-number, complex-plane-as-metric-space, open-ball, open-ball-is-open, open-set-in-metric-space, limit-of-complex-function, limit-laws-for-complex-functions, complex-derivative, complex-derivative-rules, higher-complex-derivatives, holomorphic-derivatives-and-cauchy-estimates, path-in-the-complex-plane, path-integral, primitive-and-path-integral, complex-exponential-function, addition-law-of-complex-exponential, derivative-of-complex-exponential, periodicity-of-trigonometric-functions, definition-of-pi]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.3절 Residue theorem, Proposition 5.3.4, Exercise 5.3.1, Proposition 5.3.5, Exercise 5.3.2 (p.133); Example 5.3.6 (p.134); Exercise 5.3.5 (p.135)"
    checked: original
    note: "출처 Proposition 5.3.4(p.133)는 단순극 p 에서 Res(f; p) = lim_{z→p}(z − p)f(z) 이고, 위수 k 인 극에서 Res(f; p) = (1/(k − 1)!) lim_{z→p} d^{k−1}/dz^{k−1}[(z − p)^k f(z)] 라는 것이다. 증명은 Exercise 5.3.1 로 남긴다. 이 항목 (2)는 위수가 m 인 극뿐 아니라 (z − a)^m f 가 a 에서 메워지는 모든 경우, 곧 위수가 m 이하인 극과 제거가능 특이점까지 덮게 진술하고, (3)이 단순극의 꼴이다. 증명은 (1)을 먼저 고계 도함수의 적분 공식으로 보이고 극한의 꼴은 도함수의 연속으로 얻는다. 출처 Proposition 5.3.5(p.133)는 f = h/g 이고 h, g 가 p 에서 정칙이며 g 가 p 를 단순 영점으로 가지면 Res(f; p) = h(p)/g′(p) 라는 것이다. 증명은 Exercise 5.3.2 로 남긴다. 이 항목 (4)는 같은 내용을, h/q 가 정칙인 구멍 뚫린 원판을 진술 안에서 정해 두고 진술한다. Proposition 5.3.5 는 괄호로 'f 는 p 에서 많아야 단순극을 갖는다'(f has at most a simple pole at p)고 적는다. 확인 질문 '(4)에서 $h(a) = 0$이면 $a$는 어떤 특이점인가?' 는 그 가운데 단순극이 아닌 경우를 묻는다. Example 5.3.6(p.134)은 1/(1 + z²) 의 단순극 i 에서의 유수를 세 명제로 각각 구하며, 몫의 꼴로는 1/(2i) 이다. 예시 '$1/(z^4 + 1)$의 단순극' 은 같은 발상(다항식의 단순 영점에서 1/q′ 로 읽기)이다. Exercise 5.3.5 b)(p.135)의 ∫ cos(3x)/(x⁴ + 1) dx 도 z⁴ + 1 의 단순 영점에서의 유수를 쓴다."
  - ref: beck-first-course-complex-analysis
    loc: "Residues 절, Proposition prop_residueAsLimit 과 증명, source/sec_residues.ptx:104–156; Example ex_expoversinrev 와 그 뒤 예, 163–224; Proposition lem_computing_residues2 와 증명, 225–275; 그 뒤 예 둘, 280–319; 9장 연습문제, source/exercises-chap9.ptx:139–151, 194–244, 287–300; Residues 절, 명제 뒤 문단, source/sec_residues.ptx:157–163; Variations on a Theme 절, Example ex52, source/sec_variationstheme.ptx:130–186; 5장 연습문제 ex_5_1, ex_1__1_x_4_, source/exercises-chap5.ptx:102–201, 389–401"
    checked: original
    note: "출처 Proposition prop_residueAsLimit (b)(104–127줄)는 위수 n 인 극에서 Res = (1/(n − 1)!) lim_{z→z_0} d^{n−1}/dz^{n−1}((z − z_0)^n f(z)) 이고, 증명(128–156줄)은 (z − z_0)^n f 의 로랑 급수가 멱급수라는 것과 테일러 공식으로 c_{−1} 을 읽는다. 이 항목의 (1)도 c_{−1} 을 (z − a)^m f 를 채운 함수의 (m − 1)계 도함수로 읽는다는 점에서 같은 발상이고, 극한이나 로랑 급수의 비교 대신 고계 도함수의 적분 공식을 쓴다. 출처 Proposition lem_computing_residues2(225–237줄)는 f, g 가 z_0 에서 정칙이고 z_0 이 g 의 단순 영점이면 Res(f/g) = f(z_0)/g′(z_0) 이라는 것이고, 증명(238–275줄)은 g 의 멱급수에서 (z − z_0) 를 떼어 낸다. 이 항목 (4)의 증명이 리만 제거가능 특이점 정리의 (2)로 q = (z − a)φ 로 쓰는 것은 같은 발상이다. 출처의 예(163–224줄, 280–319줄)는 exp(z)/sin(z), sin(z)/z³, (z² + 2)/((exp(z) − 1)cos(z)) 로 모두 사인이나 코사인을 쓴다. 9장 연습문제(139–151줄)는 단순극의 유수에 정칙함수 g 를 곱하면 g(z_0) 배가 된다는 것을 증명하라는 것이다. 9장 연습문제(194–244줄)의 ∫_{C[i−1,1]} dz/(z⁴ + 4) 는 z⁴ 에 상수를 더한 분모의 단순극에서 유수를 구하는 것으로, 예시 '$1/(z^4 + 1)$의 단순극' 과 같은 발상이다. 연습문제 ex_computing_residues2(287–300줄)는 g 가 z_0 을 이중 영점으로 가질 때의 공식을 묻는다. 출처는 Proposition prop_residueAsLimit 뒤 문단(157–163줄)에서 이 명제를 코시 적분 공식들(cauchyformula, cauchyformula2, cauchyformula3)과 비교해 보라고 적는다. Variations on a Theme 절의 Example ex52(sec_variationstheme.ptx:130–186)는 0 둘레의 경로 위의 ∫ (1/(z − 1))/z² dz 를 도함수의 적분 공식으로 2πi (d/dz)(1/(z − 1))|_{z=0} 로 구하는데, (1)의 g = 1/(z − 1), m = 2 인 경우와 같은 계산이다. 5장 연습문제 ex_5_1(exercises-chap5.ptx:102–201)의 exp z/z³ 와 exp(2z)/((z − 1)²(z − 2)) 의 원 위의 적분은 정함수를 (z − a)^m 으로 나눈 꼴의 적분이라는 점에서 예시 '위수 3 인 극에서의 유수' 와 같은 발상이다. 5장 연습문제 ex_1__1_x_4_(389–401줄)는 ∫ dx/(x⁴ + 1) 을 구하게 하는데, z⁴ + 1 의 영점에서의 1/(z⁴ + 1) 을 다룬다는 점에서 예시 '$1/(z^4 + 1)$의 단순극' 과 같은 대상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
고립 특이점, 제거가능 특이점, 채운 함수, $(z - a)^k f$는 [[isolated-singularity|고립 특이점]]의 것이고, 극과 극의 위수, 단순극은 [[pole-and-its-order|극과 극의 위수]]의 것이다. 유수 $\operatorname{Res}(f, a)$는 [[residue|유수]]의 것이다. 복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산은 [[complex-field]], 거듭제곱은 [[power-of-a-complex-number]]의 것이다. $\mathbb{C}$의 거리와 열린 공 $B(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다. 극한 $\lim_{z \to a}$는 [[limit-of-complex-function|복소함수의 극한]]의 것이다. 정칙함수와 도함수 $q'$은 [[complex-derivative|복소 미분]]의 것이고, $n$번 미분가능과 $k$계 도함수 $g^{(k)}$는 [[higher-complex-derivatives|고계 복소 도함수]]의 것이며, $0$ 이상인 정수의 계승 $n!$은 [[factorial-from-zero]]의 것이다.

아래에서 $G$는 $(\mathbb{C}, d)$의 열린집합이고 $a \in G$이며, $f : G - \{a\} \to \mathbb{C}$는 정칙함수이다. [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 도함수와 코시 부등식]]의 (1)에 의해 열린집합 위의 정칙함수는 무한 번 미분가능하므로, 아래의 고계 도함수는 모두 정해진다.

1. (**거듭제곱으로 나눈 꼴**) $m$이 자연수이고 $g : G \to \mathbb{C}$가 정칙함수이며 $G - \{a\}$의 모든 $z$에서
   $$
   f(z) = \frac{g(z)}{(z - a)^m}
   $$
   이면
   $$
   \operatorname{Res}(f, a) = \frac{g^{(m-1)}(a)}{(m - 1)!}
   $$
   이다. $g(a) = 0$이어도 된다. 특히 $m = 1$이면 $\operatorname{Res}(f, a) = g(a)$이다.
2. (**거듭제곱을 곱해 메워지는 경우**) $m$이 자연수이고 $a$가 $(z - a)^m f$의 제거가능 특이점이며, 그 채운 함수가 $F_m : G \to \mathbb{C}$라 하자. [[pole-and-its-order|극과 극의 위수]]의 (2)에 의해 이것은 정확히 $a$가 $f$의 제거가능 특이점이거나 위수가 $m$ 이하인 극일 때이고, 특히 $a$가 $f$의 위수 $m$인 극이면 성립한다. 그러면
   $$
   \operatorname{Res}(f, a) = \frac{F_m^{(m-1)}(a)}{(m - 1)!}
   $$
   이고, $(z - a)^m f$의 $(m - 1)$계 도함수 $\bigl((z - a)^m f\bigr)^{(m-1)} : G - \{a\} \to \mathbb{C}$는 $a$에서 $F_m^{(m-1)}(a)$로 수렴한다. 따라서
   $$
   \begin{aligned}
   &\operatorname{Res}(f, a) = \frac{1}{(m - 1)!} \\
   &\quad \cdot \lim_{z \to a} \bigl((z - a)^m f\bigr)^{(m-1)}(z)
   \end{aligned}
   $$
   이다.
3. (**단순극**) $a$가 $f$의 제거가능 특이점이거나 단순극이면 $(z - a) f$는 $a$에서 수렴하고
   $$
   \operatorname{Res}(f, a) = \lim_{z \to a} (z - a) f(z)
   $$
   이다.
4. (**단순 영점으로 나눈 몫**) $h$, $q : G \to \mathbb{C}$가 정칙함수이고 $q(a) = 0$이며 $q'(a) \ne 0$이라 하자. 그러면 실수 $r > 0$이 있어 $B(a, r) \subseteq G$이고 $0 < |z - a| < r$인 모든 복소수 $z$에서 $q(z) \ne 0$이다. 그런 실수 $r$마다 $V = B(a, r)$로 두면, $z$에서의 값이 $h(z)/q(z)$인 함수 $V - \{a\} \to \mathbb{C}$는 정칙함수이고(따라서 $a$는 그 고립 특이점이고)
   $$
   \operatorname{Res}\Bigl(\frac{h}{q}, a\Bigr) = \frac{h(a)}{q'(a)}
   $$
   이다. 여기서 왼쪽의 $h/q$는 그 함수 $V - \{a\} \to \mathbb{C}$이다. $h(a) = 0$이어도 된다.
:::

:::english
Isolated singularities, removable singularities, filled functions and $(z - a)^k f$ are those of the entry on isolated singularities, and poles, their orders and simple poles are those of the entry on poles and their orders. The residue $\operatorname{Res}(f, a)$ is that of the entry on residues. Complex numbers and $i$ are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ those of the entry on the field of complex numbers, and powers those of the entry on powers of a complex number. The metric of $\mathbb{C}$ and open balls $B(a, r)$ are those of the entry on the metric of the complex plane, and open sets are those of the entry on open sets in a metric space, in $(\mathbb{C}, d)$. Limits $\lim_{z \to a}$ are those of the entry on limits of complex functions. Holomorphic functions and derivatives $q'$ are those of the entry on the complex derivative, $n$ times differentiable and $k$th derivatives $g^{(k)}$ are those of the entry on higher complex derivatives, and factorials $n!$ of nonnegative integers are those of the entry on factorials from zero.

Below, $G$ is an open set of $(\mathbb{C}, d)$, $a \in G$, and $f : G - \{a\} \to \mathbb{C}$ is a holomorphic function. By (1) of the entry on derivatives of holomorphic functions and the Cauchy estimates, a holomorphic function on an open set is infinitely differentiable, so all higher derivatives below are defined.

1. (**Quotient by a power**) If $m$ is a natural number, $g : G \to \mathbb{C}$ is a holomorphic function and
   $$
   f(z) = \frac{g(z)}{(z - a)^m}
   $$
   for all $z$ in $G - \{a\}$, then
   $$
   \operatorname{Res}(f, a) = \frac{g^{(m-1)}(a)}{(m - 1)!}.
   $$
   Here $g(a) = 0$ is allowed. In particular, if $m = 1$ then $\operatorname{Res}(f, a) = g(a)$.
2. (**When multiplying by a power fills the singularity**) Let $m$ be a natural number, let $a$ be a removable singularity of $(z - a)^m f$, and let $F_m : G \to \mathbb{C}$ be its filled function. By (2) of the entry on poles and their orders, this happens exactly when $a$ is a removable singularity of $f$ or a pole of order at most $m$; in particular it holds when $a$ is a pole of order $m$ of $f$. Then
   $$
   \operatorname{Res}(f, a) = \frac{F_m^{(m-1)}(a)}{(m - 1)!},
   $$
   and the $(m - 1)$th derivative $\bigl((z - a)^m f\bigr)^{(m-1)} : G - \{a\} \to \mathbb{C}$ of $(z - a)^m f$ converges at $a$ to $F_m^{(m-1)}(a)$. Hence
   $$
   \begin{aligned}
   &\operatorname{Res}(f, a) = \frac{1}{(m - 1)!} \\
   &\quad \cdot \lim_{z \to a} \bigl((z - a)^m f\bigr)^{(m-1)}(z).
   \end{aligned}
   $$
3. (**Simple poles**) If $a$ is a removable singularity or a simple pole of $f$, then $(z - a) f$ converges at $a$ and
   $$
   \operatorname{Res}(f, a) = \lim_{z \to a} (z - a) f(z).
   $$
4. (**Quotient by a simple zero**) Let $h$, $q : G \to \mathbb{C}$ be holomorphic functions with $q(a) = 0$ and $q'(a) \ne 0$. Then there is a real $r > 0$ with $B(a, r) \subseteq G$ such that $q(z) \ne 0$ for all complex $z$ with $0 < |z - a| < r$. For every such real $r$, putting $V = B(a, r)$, the function $V - \{a\} \to \mathbb{C}$ whose value at $z$ is $h(z)/q(z)$ is holomorphic (so $a$ is its isolated singularity) and
   $$
   \operatorname{Res}\Bigl(\frac{h}{q}, a\Bigr) = \frac{h(a)}{q'(a)},
   $$
   where $h/q$ on the left denotes that function $V - \{a\} \to \mathbb{C}$. Here $h(a) = 0$ is allowed.
:::

## 직관

유수는 로랑 전개의 $(z - a)^{-1}$의 계수입니다. $f = g/(z - a)^m$이면 $g$의 멱급수 $\sum_n c_n (z - a)^n$을 $(z - a)^m$으로 나눈 것이 $f$의 로랑 전개이므로, $(z - a)^{-1}$의 자리에 오는 것은 $g$의 $(m - 1)$번째 계수 $c_{m-1} = g^{(m-1)}(a)/(m - 1)!$입니다. (1)은 이것을 말합니다. 증명은 계수를 맞추는 대신 원 위의 적분으로 바로 합니다. 유수의 원 위의 적분과 고계 도함수의 적분 공식이 같은 적분이기 때문입니다.

(2)는 $g$를 모를 때 쓰는 꼴입니다. $(z - a)^m f$를 메운 함수가 $g$이므로, 그 도함수를 $a$ 밖에서 계산해 $a$로 극한을 보내면 됩니다. 이때 $m$은 극의 위수와 같을 필요가 없고 위수 이상이면 됩니다(제거가능 특이점이면 아무 자연수나 됩니다). 위수보다 작게 잡으면 $(z - a)^m f$가 메워지지 않아 극한이 없을 수 있습니다(아래 반례).

(4)는 분모가 $a$에서 한 번만 $0$이 되는 흔한 경우입니다. $q$에서 $z - a$를 하나 떼어 내면 $q = (z - a)\varphi$이고 $\varphi(a) = q'(a)$이므로, $h/q = (h/\varphi)/(z - a)$가 되어 (1)의 $m = 1$인 경우가 됩니다.

## 증명

:::idea
(1)은 유수를 원 위의 적분으로 쓰고 그것을 $g$의 $(m - 1)$계 도함수의 적분 공식과 맞춥니다. (2)와 (3)은 $f = F_m/(z - a)^m$으로 (1)을 쓰고, 극한은 $F_m^{(m-1)}$이 연속이라는 것으로 얻습니다. (4)는 리만 제거가능 특이점 정리의 (2)로 $q = (z - a)\varphi$로 쓰고 (1)을 $m = 1$로 씁니다.
:::

:::hint
(1)에서 $B(a, R) \subseteq G$인 $R > 0$과 $r = R/2$를 잡으면, $\gamma_{a,r}$의 상 위에서 $f(z)$와 $g(z)/(z - a)^m$은 같은 값을 갖습니다.
:::

:::proof
**(1)의 증명.** $G$가 열린집합이므로 $B(a, R) \subseteq G$인 실수 $R > 0$이 있습니다. $r = R/2$로 두면 $0 < r < R$입니다. [[residue|유수]]의 (1)에 의해
$$
\operatorname{Res}(f, a) = \frac{1}{2\pi i} \int_{\gamma_{a,r}} f
$$
입니다. $\gamma_{a,r}$의 상의 점 $z$는 $|z - a| = r$이므로 $z \in G - \{a\}$이고, 거기서 $f(z) = g(z)/(z - a)^m$입니다. 따라서 [[path-integral|경로 적분]]의 (1)(상 위의 값)에 의해 $\int_{\gamma_{a,r}} f = \int_{\gamma_{a,r}} g(z)/(z - a)^m\,dz$입니다. 한편 [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 도함수와 코시 부등식]]의 (2)를 $g$와 $n = m - 1$에 쓰면 $n + 1 = m$이므로
$$
\begin{aligned}
g^{(m-1)}(a) &= \frac{(m - 1)!}{2\pi i} \\
&\quad \cdot \int_{\gamma_{a,r}} \frac{g(z)}{(z - a)^m}\,dz
\end{aligned}
$$
입니다. $(m - 1)! \ne 0$이므로 두 식에서 $\operatorname{Res}(f, a) = g^{(m-1)}(a)/(m - 1)!$입니다. $m = 1$이면 $g^{(0)} = g$이고([[higher-complex-derivatives|고계 복소 도함수]]의 (1)) $0! = 1$이므로 $\operatorname{Res}(f, a) = g(a)$입니다. 이 증명은 $g(a)$의 값을 쓰지 않습니다.

**(2)의 증명.** $F_m$은 정칙이고 $G - \{a\}$의 모든 $z$에서 $F_m(z) = (z - a)^m f(z)$입니다. $z \ne a$이면 $(z - a)^m \ne 0$이므로 $f(z) = F_m(z)/(z - a)^m$이고, (1)을 $g = F_m$으로 쓰면 첫 등식을 얻습니다.

극한. $(z - a)^m f$는 $F_m$의 $G - \{a\}$로의 제한이고, $G - \{a\}$는 열린집합입니다([[isolated-singularity|고립 특이점]]의 (1)). $F_m$은 무한 번 미분가능하므로 [[higher-complex-derivatives|고계 복소 도함수]]의 (5)의 (i)을 $U = G - \{a\}$로 쓰면 $(z - a)^m f$는 $m - 1$번 미분가능하고
$$
\bigl((z - a)^m f\bigr)^{(m-1)} = F_m^{(m-1)}\big|_{G - \{a\}}
$$
입니다. [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 도함수와 코시 부등식]]의 (1)에 의해 $F_m^{(m-1)}$은 연속이고, 고립 특이점의 (1)에 의해 $a$는 $G$의 집적점이므로 [[limit-of-complex-function|복소함수의 극한]]의 (11)의 (i)에 의해 $F_m^{(m-1)}$은 $a$에서 $F_m^{(m-1)}(a)$로 수렴합니다. 극한의 (6)의 (ii)에 의해 그 $G - \{a\}$로의 제한도 $a$에서 같은 수로 수렴합니다. 이것을 첫 등식에 넣으면 마지막 식을 얻습니다.

**(3)의 증명.** $a$가 $f$의 제거가능 특이점이거나 위수 $1$인 극이면, [[pole-and-its-order|극과 극의 위수]]의 (2)를 $k = 1$로 써서 $a$는 $(z - a) f$의 제거가능 특이점입니다. (2)를 $m = 1$로 쓰면 $(z - a)^1 f$의 $0$계 도함수는 그 함수 자신이고([[higher-complex-derivatives|고계 복소 도함수]]의 (1)) $0! = 1$이므로, $(z - a) f$는 $a$에서 수렴하고 $\operatorname{Res}(f, a) = \lim_{z \to a} (z - a) f(z)$입니다.

**(4)의 증명.** [[riemann-removable-singularity-theorem|리만 제거가능 특이점 정리]]의 (2)를 $q$에 쓰면 정칙함수 $\varphi : G \to \mathbb{C}$가 있어 $\varphi(a) = q'(a)$이고, $q(a) = 0$이므로 $G$의 모든 $z$에서 $q(z) = (z - a)\varphi(z)$입니다.

$r$이 있다는 것. $\varphi(a) \ne 0$이고 $\varphi$는 $a$에서 미분가능하므로 [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (i)에 의해 실수 $r > 0$이 있어 $B(a, r) \subseteq G$이고 $B(a, r)$의 모든 점에서 $\varphi \ne 0$입니다. $0 < |z - a| < r$이면 $z - a \ne 0$이고 $\varphi(z) \ne 0$이므로 $q(z) = (z - a)\varphi(z) \ne 0$입니다.

유수. 이제 $r$이 진술의 조건을 만족하는 아무 실수이고 $V = B(a, r)$라 합시다. $V - \{a\}$의 점 $z$에서 $q(z) \ne 0$이고 $z - a \ne 0$이므로 $\varphi(z) = q(z)/(z - a) \ne 0$이며, $\varphi(a) = q'(a) \ne 0$입니다. 곧 $\varphi$는 $V$의 어느 점에서도 $0$이 아닙니다. $V$는 열린집합이고([[open-ball-is-open|열린 공은 열린집합]]의 (1)) $h|_V$, $\varphi|_V$는 정칙이므로([[complex-derivative|복소 미분]]의 (4)의 (i)), 복소 미분의 법칙의 (3)의 (iii)에 의해 $z \in V$에서의 값이 $g(z) = h(z)/\varphi(z)$인 함수 $g : V \to \mathbb{C}$는 정칙함수입니다. $V - \{a\}$의 점 $z$에서
$$
\frac{h(z)}{q(z)} = \frac{h(z)}{(z - a)\varphi(z)} = \frac{g(z)}{z - a}
$$
입니다. $z$에서의 값이 $(z - a)^{-1}$인 함수 $\mathbb{C} - \{a\} \to \mathbb{C}$는 [[primitive-and-path-integral|원시함수와 경로 적분]]의 (4)의 (i)($k = -1$)에 의해 정칙이므로 그 $V - \{a\}$로의 제한도 정칙이고, 오른쪽은 정칙함수 $g|_{V - \{a\}}$와 그것의 곱이므로 복소 미분의 법칙의 (2)에 의해 $h/q : V - \{a\} \to \mathbb{C}$는 정칙함수이고 $a$는 그 고립 특이점입니다($V - \{a\}$는 고립 특이점의 (1)에 의해 열린집합입니다). (1)을 $G = V$, $m = 1$, 이 $g$로 쓰면
$$
\operatorname{Res}\Bigl(\frac{h}{q}, a\Bigr) = g(a) = \frac{h(a)}{\varphi(a)} = \frac{h(a)}{q'(a)}
$$
입니다. 이 계산은 $h(a)$의 값을 쓰지 않으므로 $h(a) = 0$이어도 됩니다.
:::

## 예시와 반례

:::example[위수 3 인 극에서의 유수]
$z$에서의 값이 $\exp(2z)/(z - 1)^3$인 함수 $f : \mathbb{C} - \{1\} \to \mathbb{C}$를 봅시다. $g(z) = \exp(2z)$로 두면 [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (3)($c = 2$, $b = 0$)에 의해 $g$는 정함수이고 모든 $n$과 $z$에서 $g^{(n)}(z) = 2^n \exp(2z)$입니다. $\mathbb{C} - \{1\}$에서 $f(z) = g(z)/(z - 1)^3$이므로 (1)을 $a = 1$, $m = 3$으로 쓰면
$$
\begin{aligned}
\operatorname{Res}(f, 1) &= \frac{g''(1)}{2!} \\
&= \frac{4\exp(2)}{2} = 2\exp(2)
\end{aligned}
$$
입니다. 이 값은 약 $14.778$입니다. $g(1) = \exp(2) \ne 0$이므로 [[pole-and-its-order|극과 극의 위수]]의 (1)에 의해 $1$은 위수 $3$인 극이고, (2)의 식으로 계산해도 같은 값이 나옵니다.
:::

:::example[$1/(z^4 + 1)$의 단순극]
$\omega = \exp(i\pi/4)$로 둡시다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (3)과 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $\omega^4 = \exp(4 \cdot i\pi/4) = \exp(i\pi) = -1$입니다. $h$를 값이 $1$인 상수함수 $\mathbb{C} \to \mathbb{C}$, $q(z) = z^4 + 1$로 두면 둘 다 정함수이고 $q(\omega) = 0$이며, [[complex-derivative-rules|복소 미분의 법칙]]의 (4)의 (iii)에 의해 $q'(z) = 4z^3$입니다. $\omega \ne 0$이므로([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (2)) $q'(\omega) = 4\omega^3 \ne 0$입니다. (4)에 의해 $\omega$ 둘레의 작은 구멍 뚫린 원판 위에서
$$
\operatorname{Res}\Bigl(\frac{1}{q}, \omega\Bigr) = \frac{1}{4\omega^3} = \frac{\omega}{4\omega^4} = -\frac{\omega}{4}
$$
입니다. 왼쪽의 $1/q$는 (4)의 $V - \{\omega\}$ 위의 함수이고, (4)의 조건을 만족하는 $r$을 어떻게 잡아도 값은 같습니다.
:::

:::counterexample[위수보다 작은 거듭제곱으로 잡은 극한]
$z$에서의 값이 $\exp(z)/z^2$인 함수 $f : \mathbb{C} - \{0\} \to \mathbb{C}$에 (1)을 $g = \exp$, $m = 2$로 쓰면 $\operatorname{Res}(f, 0) = \exp'(0)/1! = \exp(0) = 1$입니다([[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1)). 그러나 (3)의 극한 꼴을 그대로 쓰면 틀립니다. $(z - 0) f$의 $z$에서의 값은 $\exp(z)/z$인데, 이것이 $0$에서 어떤 복소수 $L$로 수렴한다면 [[limit-laws-for-complex-functions|복소함수의 극한 법칙]]에 의해 $z$는 $0$에서 $0$으로 수렴하므로([[limit-of-complex-function|복소함수의 극한]]의 (5)) $\exp(z) = z \cdot (\exp(z)/z)$는 $0$에서 $0 \cdot L = 0$으로 수렴해야 하는데(곱의 법칙 (4)), $\exp$는 정함수라 연속이므로([[complex-derivative|복소 미분]]의 (3)) [[limit-of-complex-function|복소함수의 극한]]의 (11)의 (i)과 (6)의 (ii)에 의해 그 제한은 $0$에서 $\exp(0) = 1$로 수렴하고, 극한의 (3)(유일성)에 의해 $1 = 0$이 되기 때문입니다. $\mathbb{C} - \{0\}$에서 $f(z) = \exp(z)/z^2$이고 $\exp(0) \ne 0$이므로 [[pole-and-its-order|극과 극의 위수]]의 (1)에 의해 $0$은 $f$의 위수 $2$인 극이고, (3)의 가정(제거가능 특이점이거나 단순극)이 성립하지 않습니다. (2)는 $m$을 위수 이상으로 잡아야 씁니다.
:::

## 확인 질문

:::check[$f(z) = 1/(z - a)$를 $(z - a)/(z - a)^2$으로 보고 (1)을 $m = 2$로 써도 맞는 값이 나오는가?]
나옵니다. $g(z) = z - a$는 정함수이고 $g(a) = 0$이며 $g'(a) = 1$이므로([[complex-derivative|복소 미분]]의 (5)) (1)은 $\operatorname{Res}(f, a) = g'(a)/1! = 1$을 줍니다. 이것은 [[residue|유수]]의 (5)의 값과 같습니다. (1)은 $g(a) \ne 0$을 요구하지 않으므로 $m$을 극의 위수보다 크게 잡아도 됩니다.
:::

:::check[(4)에서 $h(a) = 0$이면 $a$는 어떤 특이점인가?]
제거가능 특이점입니다. (4)의 증명에서 $V - \{a\}$ 위의 $h/q$는 $g/(z - a)$이고 $g(a) = h(a)/q'(a) = 0$이므로, [[riemann-removable-singularity-theorem|리만 제거가능 특이점 정리]]의 (2)로 $g = (z - a)g_1$로 쓰면 $h/q = g_1$이 $V - \{a\}$에서 성립하여 정칙함수 $g_1$이 $h/q$를 메웁니다. 유수는 (4)의 식대로 $0$이고, 이것은 [[residue|유수]]의 (4)의 (i)과 맞습니다. 예컨대 $h(z) = z$, $q(z) = z(z - 1)$, $a = 0$이면 $q'(0) = -1$이고 $h/q$는 $0$ 근처에서 $1/(z - 1)$입니다.
:::
