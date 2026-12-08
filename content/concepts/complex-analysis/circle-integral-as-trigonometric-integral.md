---
title: 단위원 위의 적분과 삼각함수의 적분
title_en: Integrals over the Unit Circle as Trigonometric Integrals
aliases: [단위원 위의 경로 적분, 삼각함수의 적분을 경로 적분으로, z = exp(it) 치환, integral over the unit circle, trigonometric integral as a contour integral]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "단위원을 한 바퀴 도는 원 경로 위에서 F(z)/(iz) 의 경로 적분이 0 에서 2π 까지 F(exp(it)) 의 적분과 같다는 것, 단위원 위의 점 z = exp(it) 에서 cos(kt) 와 sin(kt) 가 z 의 거듭제곱으로 쓰인다는 것, F(exp(it)) 가 실수인 복소수이면 이 경로 적분이 실함수의 적분을 옮긴 것이라는 것을 증명한다. 삼각함수의 적분을 원 위의 경로 적분으로 바꾸는 도구이다."
requires: [function, interval, riemann-integral, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, complex-exponential-function, definition-of-pi, cosine-and-sine, de-moivre-formula, periodicity-of-trigonometric-functions, unit-circle-parametrization, subspace-topology, subspace-and-continuity, continuity-of-complex-operations, path-in-the-complex-plane, path-integral, integral-of-complex-valued-function, integrals-over-circles]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.3절 Residue theorem, Example 5.3.7 앞 문단과 Example 5.3.7 (p.135); 1.2절 Polar form and the exponential, 1.2.1 소절의 오일러 공식에서 얻는 cos θ, sin θ 의 지수함수 꼴 (p.15); 3.1절 Line integrals, Example 3.1.4, Exercise 3.1.1, 3.1.2 (p.54); 5.3절 Exercise 5.3.7 (p.135)"
    checked: original
    note: "출처 Example 5.3.7 앞 문단(p.135)은 삼각함수의 적분이 흔히 단위원 위의 경로 적분이라고 하고, 단위원 위에서 z̄ = 1/z 이므로 z = e^{iθ} 이면 cos θ = Re z = (z + 1/z)/2, sin θ = Im z = (z − 1/z)/(2i) 라고 적는다. 이어지는 Example 5.3.7 은 c > 1 에서 ∫_0^{2π} 1/(c + cos θ) dθ 를 ∫_{∂𝔻} 1/(c + (z + 1/z)/2) · 1/(iz) dz 로 바꿔 쓰는 등식으로 시작한다. 이 바꿔 쓰기가 (1)과 (2)의 k = 1 이다. (2)는 그 문단의 식을 k = 1 에서 정수 k 로 넓힌 것이고, 출처 p.15 의 cos θ = (e^{iθ} + e^{−iθ})/2, sin θ = (e^{iθ} − e^{−iθ})/(2i) 와 같은 꼴이다. 예시 '(cos t)² 의 적분'의 계산은 출처 Exercise 3.1.1(p.54, 0 이 아닌 정수 k 에서 ∫_0^{2π} e^{ikt} dt = 0)과 같은 사실을 쓴다. 출처 Example 3.1.4(p.54)는 원점 중심의 원 위에서 ∫ zⁿ dz 가 n = −1 이면 2πi 이고 아니면 0 이라고 계산하고, Exercise 3.1.2(p.54)는 그 원 위에서 Σ_{n=−d}^{d} c_n zⁿ 의 적분을 계산하게 한다. 예시 '(cos t)² 의 적분'과 'cos t 의 거듭제곱을 z 로 쓰기', 확인 질문 '(sin t)² 의 0 에서 2π 까지의 적분은?'과 'cos(3t) 의 0 에서 2π 까지의 적분은?'의 경로 적분은 F(z)/(iz) 가 그런 꼴이 된 뒤의 같은 계산이다. 출처 Exercise 5.3.7(p.135)은 ∫_0^{2π} cos θ/(2 + cos θ) dθ 와 ∫_0^π (sin θ)²/(2 + cos θ) dθ 를 유수 정리로 계산하게 한다."
  - ref: beck-first-course-complex-analysis
    loc: "1장 연습문제, source/exercises-chap1.ptx:555–576 (세배각 공식); 4장 연습문제, source/exercises-chap4.ptx:375–402 (I(k) = (1/2π)∫_0^{2π} e^{ikt} dt), source/exercises-chap4.ptx:703–721 (ex_4_5); Definition and Basic Properties 절의 예, source/sec_intdef.ptx:200–228"
    checked: original
    note: "출처 연습문제 ex_4_5(exercises-chap4.ptx:703–721)는 ∫_0^{2π} dφ/(2 + sin φ) 를 사인을 지수함수로 쓰고 z = e^{iφ} 로 치환해 복소 적분으로 바꾸어 계산하게 하고, 답을 2π/√3 으로 적는다. 이 항목의 (1)–(3)이 그 치환을 경로 적분의 정의로 정당화한다. sec_intdef.ptx:200–228 의 예는 단위원의 두 매개화를 견주면서, 매개화 e^{it}(0 ≤ t ≤ 2π)를 따른 적분을 i∫_0^{2π} f(e^{it}) e^{it} dt 로 쓴다. 예시 '(cos t)² 의 적분'의 계산은 exercises-chap4.ptx:375–402 의 연습문제(0 이 아닌 정수 k 에서 I(k) = 0)와 같은 사실을 쓴다. 예시 'cos t 의 거듭제곱을 z 로 쓰기'의 등식 (cos t)³ = ¼cos(3t) + ¾cos t 는 1장 연습문제(exercises-chap1.ptx:555–576)가 Proposition easyexp(e^{iφ} 의 성질)로 이끌어 내게 하는 세배각 공식 cos(3φ) = cos³φ − 3cos φ sin²φ 와 (cos φ)² + (sin φ)² = 1 을 함께 쓰면 나온다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
함수는 [[function]], 닫힌구간은 [[interval]], 실함수의 적분은 [[riemann-integral]]의 것이다. 복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 거듭제곱(음의 정수 지수는 $0$이 아닌 복소수에만)은 [[power-of-a-complex-number]], 복소 지수함수는 [[complex-exponential-function]], 원주율 $\pi$는 [[definition-of-pi|원주율]], 코사인과 사인은 [[cosine-and-sine|코사인과 사인]], 원 $\mathbb{T}$는 [[unit-circle-parametrization|단위원의 매개화]]의 것이다. 원 경로 $\gamma_{a,r}$와 그 상은 [[path-in-the-complex-plane|경로]]의 것이고, "상 위에서 연속"과 경로 적분은 [[path-integral|경로 적분]]의 것이며, 실변수 복소수값 함수의 적분은 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 것이다. $\mathbb{C}$의 부분집합에는 부분공간 위상([[subspace-topology]])을 준다.

아래에서 $\mathbb{T} \subseteq S \subseteq \mathbb{C}$이고 $F : S \to \mathbb{C}$는 $\mathbb{T}$ 위에서 연속인 함수이다. $S' = \{z \in S : z \ne 0\}$로 두고, $z$에서의 값이 $F(z)/(iz)$인 함수 $S' \to \mathbb{C}$를 생각한다. $\int_{\gamma_{0,1}} \frac{F(z)}{iz}\,dz$는 이 함수의 경로 적분이다.

1. (단위원 위의 적분) $\gamma_{0,1}$의 상은 $\mathbb{T}$이고 $\mathbb{T} \subseteq S'$이다. $z$에서의 값이 $F(z)/(iz)$인 함수 $S' \to \mathbb{C}$는 $\mathbb{T}$ 위에서 연속이고, $t$에서의 값이 $F(\exp(it))$인 함수 $[0, 2\pi] \to \mathbb{C}$는 연속이며
   $$
   \begin{aligned}
   &\int_{\gamma_{0,1}} \frac{F(z)}{iz}\,dz \\
   &\quad = \int_0^{2\pi} F\bigl(\exp(it)\bigr)\,dt
   \end{aligned}
   $$
   이다. 오른쪽은 실변수 복소수값 함수의 적분이다.
2. (삼각함수를 $z$의 거듭제곱으로) $t$를 실수라 하고 $z = \exp(it)$로 두자. 그러면 $z \in \mathbb{T}$이고 $z^{-1} = \overline{z}$이다. 또 모든 정수 $k$에서 $z^k = \exp(ikt)$이고
   $$
   \begin{aligned}
   \iota\bigl(\cos(kt)\bigr) &= \frac{z^k + z^{-k}}{2}, \\
   \iota\bigl(\sin(kt)\bigr) &= \frac{z^k - z^{-k}}{2i}
   \end{aligned}
   $$
   이다. 특히 $k = 1$이면 $\iota(\cos t) = (z + z^{-1})/2$이고 $\iota(\sin t) = (z - z^{-1})/(2i)$이다.
3. (실함수의 적분) 실함수 $u : [0, 2\pi] \to \mathbb{R}$가 $[0, 2\pi]$의 모든 $t$에서 $F(\exp(it)) = \iota(u(t))$를 만족하면, $u$는 적분가능하고
   $$
   \iota\Bigl(\int_0^{2\pi} u\Bigr) = \int_{\gamma_{0,1}} \frac{F(z)}{iz}\,dz
   $$
   이다.
:::

:::english
Let $\mathbb{T} \subseteq S \subseteq \mathbb{C}$ and let $F : S \to \mathbb{C}$ be continuous on $\mathbb{T}$. Put $S' = \{z \in S : z \ne 0\}$ and consider the function $S' \to \mathbb{C}$ whose value at $z$ is $F(z)/(iz)$.

1. (Integral over the unit circle) The image of $\gamma_{0,1}$ is $\mathbb{T}$, and $\mathbb{T} \subseteq S'$. The function $S' \to \mathbb{C}$ with value $F(z)/(iz)$ at $z$ is continuous on $\mathbb{T}$, the function $[0, 2\pi] \to \mathbb{C}$ with value $F(\exp(it))$ at $t$ is continuous, and
   $$
   \begin{aligned}
   &\int_{\gamma_{0,1}} \frac{F(z)}{iz}\,dz \\
   &\quad = \int_0^{2\pi} F\bigl(\exp(it)\bigr)\,dt,
   \end{aligned}
   $$
   where the right side is the integral of a complex-valued function of a real variable.
2. (Trigonometric functions as powers of $z$) Let $t$ be real and $z = \exp(it)$. Then $z \in \mathbb{T}$ and $z^{-1} = \overline{z}$. For every integer $k$, $z^k = \exp(ikt)$ and
   $$
   \begin{aligned}
   \iota\bigl(\cos(kt)\bigr) &= \frac{z^k + z^{-k}}{2}, \\
   \iota\bigl(\sin(kt)\bigr) &= \frac{z^k - z^{-k}}{2i}.
   \end{aligned}
   $$
   In particular, for $k = 1$, $\iota(\cos t) = (z + z^{-1})/2$ and $\iota(\sin t) = (z - z^{-1})/(2i)$.
3. (Integrals of real functions) If a real function $u : [0, 2\pi] \to \mathbb{R}$ satisfies $F(\exp(it)) = \iota(u(t))$ for every $t \in [0, 2\pi]$, then $u$ is integrable and
   $$
   \iota\Bigl(\int_0^{2\pi} u\Bigr) = \int_{\gamma_{0,1}} \frac{F(z)}{iz}\,dz.
   $$
:::

## 직관

원 경로 $\gamma_{0,1}(t) = \exp(it)$를 따라가면 $dz$ 자리에 도함수 $i\exp(it)$가 곱해집니다. $z = \exp(it)$이므로 이것은 $iz$이고, 피적분함수를 미리 $iz$로 나눠 두면 둘이 지워져 $F(\exp(it))$만 남습니다. (1)은 이 계산을 경로 적분의 정의로 적은 것입니다.

(2)는 단위원 위에서 코사인과 사인이 $z$와 $z^{-1}$의 식이라는 것입니다. 그래서 $\cos t$, $\sin t$, $\cos(2t)$ 같은 것으로 만든 식은 $z$의 식 $F(z)$가 되고, $[0, 2\pi]$ 위의 적분은 (1)에 의해 단위원 위의 경로 적분이 됩니다. 그 경로 적분은 원 위의 적분이나 유수로 계산할 수 있습니다.

(3)은 피적분함수의 값이 실수인 경우입니다. 이때 경로 적분은 실수인 복소수이고, 실함수의 적분 값을 $\iota$로 옮긴 것과 같습니다.

(3)의 가정은 $u$가 $\exp(it)$만으로 정해지는 함수, 곧 $\exp(is) = \exp(it)$이면 $u(s) = u(t)$인 함수라는 뜻을 품고 있습니다. $t = 0$과 $t = 2\pi$에서 $\exp(it)$가 같으므로 특히 $u(0) = u(2\pi)$여야 합니다. $\cos t$나 $\sin t$로 만든 식은 이 조건을 만족하지만, $t$ 자체는 만족하지 않습니다(아래 반례).

## 증명

:::idea
(1)은 원 경로 위의 적분을 정의대로 쓰고 $iz$를 지우는 것이다. (2)는 드무아브르 공식과 오일러 공식에 $kt$와 $-kt$를 넣어 더하고 빼는 것이다. (3)은 실수값 함수를 $\iota$로 옮긴 함수의 적분이다.
:::

:::hint
(1)에서 피적분함수의 연속은 $\mathbb{T}$를 정의역으로 둔 두 연속함수 $F|_{\mathbb{T}}$와 $z$에서의 값이 $iz$인 함수 $\mathbb{T} \to \mathbb{C}$의 몫으로 본다. $\mathbb{T}$의 원소는 $0$이 아니다.
:::

:::proof
아래에서 [[path-integral|경로 적분]]을 "경로 적분", [[continuity-of-complex-operations|복소수 연산의 연속]]을 "연산의 연속", [[integral-of-complex-valued-function|복소수값 함수의 적분]]을 "적분 성질", [[modulus-of-complex-number|복소수의 절댓값]]을 "절댓값"으로 줄여 쓴다. $z$에서의 값이 $F(z)/(iz)$인 함수 $S' \to \mathbb{C}$를 $G$라 하자.

**1의 증명.** [[path-in-the-complex-plane|경로]]의 (3)을 $a_0 = 0$, $r = 1$로 쓰면 $\gamma_{0,1}$의 상은 $\{z \in \mathbb{C} : |z - 0| = 1\} = \mathbb{T}$이다. $z \in \mathbb{T}$이면 $|z| = 1 \ne 0$이므로 절댓값의 (1)에 의해 $z \ne 0$이고, 가정 $\mathbb{T} \subseteq S$에서 $z \in S$이다. 따라서 $\mathbb{T} \subseteq S'$이다.

$G$가 $\mathbb{T}$ 위에서 연속임을 보이자. $\mathbb{T}$에 부분공간 위상을 준다. 가정에 의해 $F|_{\mathbb{T}} : \mathbb{T} \to \mathbb{C}$는 연속이다. 연산의 연속의 (2)에 의해 항등함수 $\mathbb{C} \to \mathbb{C}$는 연속이고, [[subspace-and-continuity]]의 (2)에 의해 그 제한 $j : \mathbb{T} \to \mathbb{C}$, $j(z) = z$도 연속이다. 연산의 연속의 (3)에 의해 $ij$도 연속이고, $\mathbb{T}$의 모든 $z$에서 $i \ne 0$, $z \ne 0$이므로 $\mathbb{C}$가 체라는 것([[complex-field]]의 (1))에 의해 $(ij)(z) = iz \ne 0$이다. 연산의 연속의 (4)의 (i)를 $Z = \mathbb{T}$, $f = F|_{\mathbb{T}}$, $g = ij$로 쓰면 $z$에서의 값이 $F(z)/(iz)$인 함수 $\mathbb{T} \to \mathbb{C}$는 연속이다. 이 함수는 $G|_{\mathbb{T}}$와 정의역, 공역, 모든 점에서의 값이 같으므로 [[function]]의 함수의 같음에 의해 $G|_{\mathbb{T}}$이다. 곧 $G$는 $\mathbb{T}$ 위에서 연속이다.

그러면 경로 적분의 정의와 그 (8)을 $a_0 = 0$, $r = 1$, $f = G$로 쓸 수 있다. 경로 적분의 정의에 의해 $t$에서의 값이 $G(\exp(it))\,i\exp(it)$인 함수 $[0, 2\pi] \to \mathbb{C}$는 연속이고, (8)에 의해
$$
\int_{\gamma_{0,1}} G = \int_0^{2\pi} G\bigl(\exp(it)\bigr)\,i\exp(it)\,dt
$$
이다. $[0, 2\pi]$의 각 $t$에서 $w = \exp(it)$로 두면 $w \in \mathbb{T}$([[unit-circle-parametrization|단위원의 매개화]]의 (2))이므로 $iw \ne 0$이고
$$
\begin{aligned}
G(w)\,iw &= F(w)\,(iw)^{-1}\,(iw) \\
&= F(w)
\end{aligned}
$$
이다. 따라서 위의 피적분함수는 $t$에서의 값이 $F(\exp(it))$인 함수와 같고, 그래서 이 함수는 연속이며 결론의 등식이 나온다.

**2의 증명.** 단위원의 매개화의 (2)에 의해 $z = \exp(it) \in \mathbb{T}$이고, 그 (1)에 의해 $z^{-1} = \overline{z}$이다. $k$를 정수라 하자. [[de-moivre-formula|드무아브르 공식]]의 (1)을 $\theta = t$, $n = k$와 $n = -k$로 쓰면
$$
\begin{gathered}
z^k = \exp(ikt), \\
z^{-k} = \exp\bigl(i(-kt)\bigr)
\end{gathered}
$$
이다. [[cosine-and-sine|코사인과 사인]]의 (1)을 $y = kt$와 $y = -kt$로 쓰고 그 (3)을 쓰면
$$
\begin{aligned}
z^k &= \iota\bigl(\cos(kt)\bigr) + \iota\bigl(\sin(kt)\bigr)i, \\
z^{-k} &= \iota\bigl(\cos(kt)\bigr) - \iota\bigl(\sin(kt)\bigr)i
\end{aligned}
$$
이다. 두 식을 더하면 $z^k + z^{-k} = 2\,\iota(\cos(kt))$이고, 빼면 $z^k - z^{-k} = 2i\,\iota(\sin(kt))$이다. $\mathbb{C}$는 체이고 $2 \ne 0$, $2i \ne 0$이므로 양변을 각각 $2$와 $2i$로 나누면 결론을 얻는다. $k = 1$이면 $z^1 = z$이다([[power-of-a-complex-number]]의 (1)).

**3의 증명.** (1)에 의해 $t$에서의 값이 $F(\exp(it))$인 함수 $g : [0, 2\pi] \to \mathbb{C}$는 연속이다. 가정에 의해 $g$는 $[0, 2\pi]$의 모든 점에서 $\iota \circ u$와 값이 같으므로 $g = \iota \circ u$이다. 적분 성질의 (3)에 의해 $g$는 적분가능하고, 그 (2)에 의해 $u$는 적분가능하며 $\int_0^{2\pi} g = \iota\bigl(\int_0^{2\pi} u\bigr)$이다. (1)의 등식과 합치면 결론을 얻는다. $\blacksquare$
:::

## 예시와 반례

:::example[(cos t)² 의 적분]
$S = \mathbb{C} - \{0\}$으로 두고 $F(z) = \bigl((z + z^{-1})/2\bigr)^2$로 정하면, $F$는 연속이므로([[continuity-of-complex-operations|복소수 연산의 연속]]의 (3)과 (4)) $\mathbb{T}$ 위에서 연속입니다. (2)에 의해 실수 $t$에서 $F(\exp(it)) = \iota(\cos t)^2 = \iota\bigl((\cos t)^2\bigr)$이므로, (3)을 $u(t) = (\cos t)^2$로 쓸 수 있습니다. $z \ne 0$이면
$$
\begin{aligned}
\frac{F(z)}{iz} &= \frac{z^2 + 2 + z^{-2}}{4iz} \\
&= \frac{1}{4i}\bigl(z + 2z^{-1} + z^{-3}\bigr)
\end{aligned}
$$
이므로 [[path-integral|경로 적분]]의 (1)과 [[integrals-over-circles|원 위의 적분]]의 (1)($a = 0$, $r = 1$, $k = 1, -1, -3$)에 의해
$$
\begin{aligned}
\int_{\gamma_{0,1}} \frac{F(z)}{iz}\,dz &= \frac{1}{4i}\bigl(0 + 2 \cdot 2\pi i + 0\bigr) \\
&= \pi
\end{aligned}
$$
입니다. (3)에 의해 $\iota\bigl(\int_0^{2\pi} (\cos t)^2\,dt\bigr) = \pi$이고, $\iota$가 단사이므로 $\int_0^{2\pi} (\cos t)^2\,dt = \pi$입니다.
:::

:::example[cos t 의 거듭제곱을 z 로 쓰기]
$z = \exp(it)$이면 (2)에 의해
$$
\begin{aligned}
\iota\bigl(\cos t\bigr)^3 &= \frac{(z + z^{-1})^3}{8} \\
&= \frac{z^3 + 3z + 3z^{-1} + z^{-3}}{8}
\end{aligned}
$$
이고, 다시 (2)를 $k = 3$과 $k = 1$로 쓰면 이것은 $\iota\bigl(\tfrac{1}{4}\cos(3t) + \tfrac{3}{4}\cos t\bigr)$입니다. $\iota$가 단사이므로 $(\cos t)^3 = \tfrac{1}{4}\cos(3t) + \tfrac{3}{4}\cos t$를 얻습니다.

적분도 바로 나옵니다. $F(z) = (z + z^{-1})^3/8$로 두면($S = \mathbb{C} - \{0\}$)
$$
\frac{F(z)}{iz} = \frac{1}{8i}\bigl(z^2 + 3 + 3z^{-2} + z^{-4}\bigr)
$$
이고, 네 항의 지수 $2$, $0$, $-2$, $-4$가 모두 $-1$이 아니므로 [[integrals-over-circles|원 위의 적분]]의 (1)에 의해 경로 적분은 $0$입니다. (3)에 의해 $\int_0^{2\pi} (\cos t)^3\,dt = 0$입니다.
:::

:::counterexample[t 자체의 적분에는 쓸 수 없다]
$u(t) = t$에 대해서는 (3)의 가정을 만족하는 $F$가 없습니다. $F(\exp(it)) = \iota(t)$가 $t = 0$과 $t = 2\pi$에서 모두 성립하면, $\exp(0) = \exp(2\pi i) = 1$이므로([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)) $F(1) = \iota(0)$이고 $F(1) = \iota(2\pi)$이어서 $0 = 2\pi$가 되기 때문입니다. $[0, 2\pi]$ 위의 함수가 $\exp(it)$를 거쳐 단위원 위의 함수로 옮겨지려면 $\exp(it)$가 같은 곳에서 값이 같아야 합니다.
:::

## 확인 질문

:::check[(sin t)² 의 0 에서 2π 까지의 적분은?]
(2)에 의해 $F(z) = \bigl((z - z^{-1})/(2i)\bigr)^2 = -(z^2 - 2 + z^{-2})/4$로 두면 $F(\exp(it)) = \iota\bigl((\sin t)^2\bigr)$입니다. $F(z)/(iz) = -\frac{1}{4i}(z - 2z^{-1} + z^{-3})$이므로 경로 적분은 $-\frac{1}{4i} \cdot (-2) \cdot 2\pi i = \pi$이고, (3)에 의해 적분은 $\pi$입니다.
:::

:::check[cos(3t) 의 0 에서 2π 까지의 적분은?]
(2)에 의해 $F(z) = (z^3 + z^{-3})/2$로 두면 $F(\exp(it)) = \iota(\cos(3t))$이고 $F(z)/(iz) = \frac{1}{2i}(z^2 + z^{-4})$입니다. 두 항 모두 지수가 $-1$이 아니므로 [[integrals-over-circles|원 위의 적분]]의 (1)에 의해 경로 적분은 $0$이고, (3)에 의해 적분은 $0$입니다.
:::
