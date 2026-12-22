---
title: 자명하지 않은 영점과 임계띠
title_en: Nontrivial Zeros and the Critical Strip
aliases: [비자명한 영점, 임계띠, 임계선, 리만 가설, "nontrivial zeros of the zeta function", "critical strip", "critical line", "Riemann hypothesis"]
kind: theorem
field: number-theory
msc: ["11M26"]
level: undergrad
summary: "제타 함수의 자명하지 않은 영점은 모두 0 < Re s < 1 인 띠 안에 있고, 완비 제타 함수의 영점과 중복도까지 같다. 영점 하나가 있으면 1 − ρ 와 켤레에도 영점이 있고, 허수부의 절댓값은 3 보다 크다. 이런 영점이 모두 Re s = 1/2 위에 있다는 것이 리만 가설이고, 여기서는 진술과 동치인 꼴만 적는다."
requires: [zeta-on-the-punctured-plane, completed-zeta-function, trivial-zeros-of-zeta, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, zeros-of-holomorphic-functions, zeta-nonvanishing-on-the-line, complex-derivative, complex-derivative-rules, calculus-of-complex-powers, complex-power-of-a-positive-real, extended-gamma-function, identity-theorem, theta-tail-integral, trigonometric-values-and-pi-estimates, laws-of-exponential-function, exponential-function]
proof: full
sources:
  - ref: perez-marco-riemann-hypothesis
    loc: "2.3절 First proof of the functional equation, p.12; 2.5절 The Riemann Hypothesis, pp.13–14"
    checked: original
    note: "p.12 는 ξ 의 영점이 실수부가 0 이상 1 이하인 'critical strip' 안에 있고, 실수가 아닌 영점 ρ 마다 1 − ρ, ρ 의 켤레, 1 − ρ 의 켤레도 영점이라고 적는다. 이 항목의 임계띠에는 경계의 두 직선을 넣지 않는다. p.14 는 리만 가설을 'Non-real zeros of the Riemann zeta function ζ are located in the critical line' 으로 진술하고, 역사와 맥락 절의 인용과 하디의 결과도 거기에 있다. p.14 의 리만의 계산값 14.134725 를 직관에 적었다. p.13 은 Ξ(t) 의 영점이 t 의 허수부가 −1/2 이상 1/2 이하인 띠에만 있다는 리만의 말을 옮기는데, s = 1/2 + it 로 옮기면 (1)의 띠에 경계를 넣은 것이다."
  - ref: gelbart-miller-riemann-zeta
    loc: "1절, pp.3–4"
    checked: original
    note: "p.3 은 리만 가설을 실수부가 1/2 보다 큰 곳에서 ζ 가 0 이 아니라는 꼴로 적고 'perhaps the most-famous unsolved problem of our day' 라 부른다. p.4 는 ξ 의 영점의 실수부가 1/2 이라는 꼴로 다시 적는다. (5)의 (다)와 (나)이다."
  - ref: loeffler-stoll-formalizing-zeta
    loc: "1.2절, p.45; 5절, pp.52–53"
    checked: original
    note: "리만 가설의 형식화된 진술을 설명한다. p.45 는 음의 짝수의 자명한 영점을 뺀 모든 영점의 실수부가 1/2 이라고 적는다. 5절은 형식화에서 ζ(1) 에도 값을 주기 때문에 그 값이 0 이 아님을 확인해야 했던 사정을 적는다. 이 사이트에서는 1 이 정의역에 들지 않는다. 반례 '(다)에서 뺀 점 1'이 다루는 점과 같은 점이다."
  - ref: mathlib4-zeta
    loc: "RiemannHypothesis (RiemannZeta.lean:181–186)"
    checked: original
    note: "리만 가설의 진술만 적은 정의이다. 음의 짝수와 1 을 뺀 영점의 실수부가 1/2 이라는 명제이고, 이 항목의 진술과 같다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
제타 함수 $\zeta : \mathbb{C} - \{1\} \to \mathbb{C}$는 [[zeta-on-the-punctured-plane]], 완비 제타 함수 $\Upsilon : \mathbb{C} - \{0, 1\} \to \mathbb{C}$는 [[completed-zeta-function]], 자명한 영점 $-2, -4, -6, \dots$은 [[trivial-zeros-of-zeta]]의 것이다. 복소수와 $\operatorname{Re}$, $\operatorname{Im}$은 [[complex-number]], 실수인 복소수와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레는 [[complex-conjugate]], 절댓값은 [[modulus-of-complex-number]], 영점과 영점의 중복도는 [[zeros-of-holomorphic-functions]]의 것이다.

**자명하지 않은 영점.** $\zeta$의 영점 가운데 자명한 영점이 아닌 것을 제타 함수의 **자명하지 않은 영점**(nontrivial zero)이라 한다. 집합 $\{s \in \mathbb{C} : 0 < \operatorname{Re} s < 1\}$을 **임계띠**(critical strip), 집합 $\{s \in \mathbb{C} : \operatorname{Re} s = \frac{1}{2}\}$을 **임계선**(critical line)이라 한다.

다음이 성립한다. 아래 (1), (3), (4)는 $\rho$가 자명하지 않은 영점일 때의 말이고, 그런 $\rho$가 있다고 주장하지 않는다.

1. (**임계띠**) $\rho$가 자명하지 않은 영점이면 $0 < \operatorname{Re} \rho < 1$이다.
2. (**완비 제타 함수의 영점**) 복소수 $\rho$가 $\zeta$의 자명하지 않은 영점인 것은 정확히 $\rho$가 $\Upsilon$의 영점일 때이다. 이때 $\zeta$와 $\Upsilon$의 영점으로서의 $\rho$의 중복도가 모두 정해지고, 두 중복도는 같다.
3. (허수부의 크기) $\rho$가 자명하지 않은 영점이면 $|\operatorname{Im} \rho| > 3$이다. 특히 $\rho$는 실수인 복소수가 아니다.
4. (**대칭**) $\rho$가 자명하지 않은 영점이면 $1 - \rho$, $\overline{\rho}$, $1 - \overline{\rho}$도 자명하지 않은 영점이고, 네 중복도는 모두 같다. $\operatorname{Re} \rho = \frac{1}{2}$이면 $1 - \overline{\rho} = \rho$이고 $1 - \rho = \overline{\rho} \ne \rho$이다. $\operatorname{Re} \rho \ne \frac{1}{2}$이면 네 점은 서로 다르다.

**리만 가설.** "제타 함수의 자명하지 않은 영점은 모두 임계선 위에 있다"는 명제를 **리만 가설**(Riemann hypothesis)이라 한다. 이 명제는 증명되지 않았고, 이 강의는 이것을 받아들이거나 쓰지 않는다.

5. (동치인 꼴) 다음 셋은 서로 동치이다.
   - (가) 리만 가설이 성립한다.
   - (나) $\Upsilon(s) = 0$인 모든 $s$에서 $\operatorname{Re} s = \frac{1}{2}$이다.
   - (다) $\frac{1}{2} < \operatorname{Re} s$이고 $s \ne 1$인 모든 복소수 $s$에서 $\zeta(s) \ne 0$이다.
:::

:::english
The zeta function $\zeta : \mathbb{C} - \{1\} \to \mathbb{C}$ is that of the entry on the zeta function on the punctured plane, the completed zeta function $\Upsilon : \mathbb{C} - \{0, 1\} \to \mathbb{C}$ that of its own entry, and the trivial zeros $-2, -4, -6, \dots$ those of their own entry. Complex numbers and $\operatorname{Re}$, $\operatorname{Im}$ are those of the entry on complex numbers, complex numbers that are real and the convention for writing real numbers in the place of complex numbers those of the entry on the field of complex numbers, conjugates those of the entry on complex conjugates, absolute values those of the entry on the modulus, and zeros and their multiplicities those of the entry on zeros of holomorphic functions.

**Nontrivial zeros.** A zero of $\zeta$ that is not a trivial zero is called a **nontrivial zero** of the zeta function. The set $\{s \in \mathbb{C} : 0 < \operatorname{Re} s < 1\}$ is called the **critical strip**, and the set $\{s \in \mathbb{C} : \operatorname{Re} s = \frac{1}{2}\}$ the **critical line**.

The following hold. Items (1), (3) and (4) speak of the case where $\rho$ is a nontrivial zero, and do not assert that such a $\rho$ exists.

1. (**Critical strip**) If $\rho$ is a nontrivial zero, then $0 < \operatorname{Re} \rho < 1$.
2. (**Zeros of the completed zeta function**) A complex number $\rho$ is a nontrivial zero of $\zeta$ exactly when $\rho$ is a zero of $\Upsilon$. In that case the multiplicities of $\rho$ as a zero of $\zeta$ and as a zero of $\Upsilon$ are both defined, and they are equal.
3. (Size of the imaginary part) If $\rho$ is a nontrivial zero, then $|\operatorname{Im} \rho| > 3$. In particular $\rho$ is not a complex number that is real.
4. (**Symmetry**) If $\rho$ is a nontrivial zero, then so are $1 - \rho$, $\overline{\rho}$ and $1 - \overline{\rho}$, and the four multiplicities are all equal. If $\operatorname{Re} \rho = \frac{1}{2}$, then $1 - \overline{\rho} = \rho$ and $1 - \rho = \overline{\rho} \ne \rho$. If $\operatorname{Re} \rho \ne \frac{1}{2}$, the four points are distinct.

**The Riemann hypothesis.** The proposition "all nontrivial zeros of the zeta function lie on the critical line" is called the **Riemann hypothesis**. It has not been proved, and this course neither assumes nor uses it.

5. (Equivalent forms) The following three are equivalent.
   - (a) The Riemann hypothesis holds.
   - (b) $\operatorname{Re} s = \frac{1}{2}$ for every $s$ with $\Upsilon(s) = 0$.
   - (c) $\zeta(s) \ne 0$ for every complex number $s$ with $\frac{1}{2} < \operatorname{Re} s$ and $s \ne 1$.
:::

## 직관

자명한 영점은 감마함수의 역수가 만드는 것이라 어디에 있는지 모두 알고 있습니다. 완비 제타 함수 $\Upsilon$은 그것을 빼고 남은 영점만을 영점으로 갖는 함수입니다. 그래서 자명하지 않은 영점에 대해서는 $\zeta$ 대신 $\Upsilon$을 보아도 잃는 것이 없고, $\Upsilon$의 두 대칭을 바로 쓸 수 있습니다. $s$를 $1 - s$로 바꾸는 대칭과 켤레의 대칭을 합치면, 임계선 밖의 영점은 하나가 있으면 넷이 한꺼번에 나타납니다. 임계선 위에서는 넷이 둘로 겹칩니다.

임계띠의 경계가 빠지는 까닭은 직선 $\operatorname{Re} s = 1$ 위에 영점이 없다는 정리입니다. 띠 안에서 실수에 가까운 쪽에도 영점이 없습니다. $\Upsilon(s) = \mathsf{W}(s) - \frac{1}{s(1 - s)}$에서 $\mathsf{W}(s)$는 띠 안에서 작고, 뺄 항은 $s$의 허수부가 작을 때 그보다 큽니다. 둘이 상쇄하려면 허수부가 어느 정도 커야 합니다. (3)의 $3$은 손으로 확인하기 쉬운 수를 고른 것이고 가장 좋은 값이 아닙니다.

자명하지 않은 영점이 실제로 있다는 것은 이 강의가 증명하지 않습니다. 수치로는 임계선 위의 $\frac{1}{2} + 14.1347\ldots i$ 가까이에 처음 나타나는 것으로 계산되어 있습니다. 위의 정리들은 영점이 있다면 어디에 어떤 모양으로 있어야 하는지를 말합니다.

## 증명

:::idea
(1)은 앞에서 알아낸 영점 없는 곳을 모으면 나온다. (2)는 임계띠에서 $\zeta$와 $\Upsilon$이 $0$이 아닌 정칙함수를 곱한 만큼만 다르다는 것이고, (4)는 $\Upsilon$의 대칭을 (2)로 옮긴 것이다. (3)은 $|\mathsf{W}(s)|$와 $\frac{1}{|s(1 - s)|}$을 견준다.
:::

:::hint
(3)에서 $0 < \operatorname{Re} s < 1$이고 $|\operatorname{Im} s| \le 3$이면 $|s|^2$과 $|1 - s|^2$은 각각 얼마보다 작은가?
:::

:::hint
중복도를 견줄 때는 먼저 한 점의 가까이에서만 인수분해를 보여도 된다는 것을 확인해 두면 같은 말을 세 번 하지 않아도 된다.
:::

:::proof
**1단계: (1).** $\rho$를 자명하지 않은 영점이라 하자. $\operatorname{Re} \rho \le 0$이면 [[trivial-zeros-of-zeta]]의 (4)에 의해 $\rho$는 자명한 영점이 되어 모순이다. $1 \le \operatorname{Re} \rho$이면 $\rho \ne 1$이므로 [[zeta-nonvanishing-on-the-line]]의 (3)과 [[zeta-on-the-punctured-plane]]의 (1)의 (ii)에 의해 $\zeta(\rho) \ne 0$이 되어 모순이다. 따라서 $0 < \operatorname{Re} \rho < 1$이다.

**2단계: 가까이에서 보는 중복도.** 다음을 먼저 보인다. $V$가 $\mathbb{C}$의 열린집합, $F : V \to \mathbb{C}$가 정칙함수, $U$가 $V$에 포함되는 열린집합, $a \in U$, $m$이 자연수라 하자. 정칙함수 $q : U \to \mathbb{C}$가 있어 $q(a) \ne 0$이고 $U$의 모든 $s$에서 $F(s) = (s - a)^m\,q(s)$이면, $a$는 $F$의 중복도 $m$인 영점이다.

$V - \{a\}$에서 $F(s)/(s - a)^m$, $U$에서 $q(s)$를 값으로 하는 함수를 $g : V \to \mathbb{C}$라 하자. 두 식은 $U - \{a\}$에서 같으므로 $g$가 정해진다. $V - \{a\}$와 $U$는 열린집합이고 $g$는 그 각각에서 정칙이므로 $g$는 정칙함수이다([[complex-derivative]]의 (4)의 (ii), [[complex-derivative-rules]]의 (3)의 (iii)). $g(a) = q(a) \ne 0$이고 $V$의 모든 $s$에서 $F(s) = (s - a)^m\,g(s)$이므로, [[zeros-of-holomorphic-functions]]의 (1)의 (나)에 의해 $a$의 중복도는 $m$이다.

**3단계: (2).** $S$를 임계띠라 하자. $S$는 열린집합이고 $0$과 $1$을 원소로 갖지 않는다. $S$의 모든 $s$에서
$$
\begin{gathered}
\Upsilon(s) = b(s)\,\zeta(s), \\
b(s) = \pi^{-s/2}\,\Gamma\Bigl(\frac{s}{2}\Bigr)
\end{gathered}
$$
이고([[zeta-on-the-punctured-plane]]의 (2)의 (ii)), $b$는 $S$에서 정칙이며 $0$이 되지 않는다([[calculus-of-complex-powers]]의 (1), [[complex-power-of-a-positive-real]]의 (2), [[extended-gamma-function]]의 (1)의 (ii), [[complex-derivative-rules]]의 (2)와 (5)).

$\rho$가 자명하지 않은 영점이면 (1)에 의해 $\rho \in S$이고 $\Upsilon(\rho) = b(\rho)\,\zeta(\rho) = 0$이다. 거꾸로 $\Upsilon(\rho) = 0$이면 [[trivial-zeros-of-zeta]]의 (2)에 의해 $0 < \operatorname{Re} \rho < 1$이고, $b(\rho) \ne 0$이므로 $\zeta(\rho) = 0$이다. $\operatorname{Re} \rho > 0$이므로 $\rho$는 자명한 영점이 아니다.

이제 중복도를 견준다. $\mathbb{C} - \{1\}$은 영역이고([[zeta-on-the-punctured-plane]]의 (1)의 (iii)) $\zeta(0) = -\frac{1}{2} \ne 0$이므로([[trivial-zeros-of-zeta]]의 (1)), [[identity-theorem]]의 (4)에 의해 $\zeta$의 모든 영점에서 중복도가 정해진다. $\rho$의 중복도를 $m$이라 하면 정칙함수 $g : \mathbb{C} - \{1\} \to \mathbb{C}$가 있어 $g(\rho) \ne 0$이고 $\zeta(s) = (s - \rho)^m\,g(s)$이다. $S$에서 $\Upsilon(s) = (s - \rho)^m\,b(s)\,g(s)$이고 $b(\rho)\,g(\rho) \ne 0$이므로, 2단계에 의해 $\Upsilon$의 영점 $\rho$의 중복도도 $m$이다.

**4단계: (3).** $s$가 $0 < \operatorname{Re} s < 1$이고 $|\operatorname{Im} s| \le 3$인 복소수라 하고 $\Upsilon(s) \ne 0$임을 보인다. $\sigma = \operatorname{Re} s$, $y = \operatorname{Im} s$로 쓰면
$$
\begin{aligned}
|s|^2 &= \sigma^2 + y^2 < 1 + y^2 \le 10, \\
|1 - s|^2 &= (1 - \sigma)^2 + y^2 < 10
\end{aligned}
$$
이므로 $|s(1 - s)| < 10$이다. 따라서 $\bigl|\frac{1}{s(1 - s)}\bigr| > \frac{1}{10}$이다. 한편 [[theta-tail-integral]]의 (5)의 (ii)에 의해 $|\mathsf{W}(s)| \le \frac{4\exp(-\pi)}{\pi}$이다. $\pi > 3$이고([[trigonometric-values-and-pi-estimates]]의 (3)), [[laws-of-exponential-function]]의 (3)과 (4)에 의해
$$
\begin{aligned}
\exp(\pi) &> \exp(3) = \exp\Bigl(\frac{1}{4}\Bigr)^{12} \\
&\ge \Bigl(\frac{5}{4}\Bigr)^{12} = \Bigl(\frac{15625}{4096}\Bigr)^2 \\
&> (3.8)^2 = 14.44
\end{aligned}
$$
이다. 첫 부등호는 [[exponential-function]]의 (2)이다. 그러므로 $\pi\exp(\pi) > 3 \cdot 14.44 > 40$이고, [[laws-of-exponential-function]]의 (2)에 의해 $|\mathsf{W}(s)| \le \frac{4}{\pi\exp(\pi)} < \frac{1}{10}$이다. [[completed-zeta-function]]의 (1)에 의해 $\Upsilon(s) = \mathsf{W}(s) - \frac{1}{s(1 - s)}$인데 두 항의 절댓값이 다르므로 $\Upsilon(s) \ne 0$이다.

$\rho$가 자명하지 않은 영점이면 (1)과 (2)에 의해 $0 < \operatorname{Re} \rho < 1$이고 $\Upsilon(\rho) = 0$이므로 $|\operatorname{Im} \rho| > 3$이다.

**5단계: (4).** $\rho$를 자명하지 않은 영점이라 하고 그 중복도를 $m$이라 하자. (2)에 의해 정칙함수 $g : \mathbb{C} - \{0, 1\} \to \mathbb{C}$가 있어 $g(\rho) \ne 0$이고 $\Upsilon(s) = (s - \rho)^m\,g(s)$이다. [[completed-zeta-function]]의 (2)에 의해
$$
\begin{aligned}
\Upsilon(s) &= \Upsilon(1 - s) \\
&= (1 - s - \rho)^m\,g(1 - s) \\
&= \bigl(s - (1 - \rho)\bigr)^m \\
&\qquad \cdot (-1)^m\,g(1 - s)
\end{aligned}
$$
이다. $s$에서의 값이 $(-1)^m\,g(1 - s)$인 함수는 $\mathbb{C} - \{0, 1\}$에서 정칙이고 $1 - \rho$에서의 값 $(-1)^m\,g(\rho)$는 $0$이 아니다. 따라서 $1 - \rho$는 $\Upsilon$의 중복도 $m$인 영점이다.

켤레를 본다. $g^*(s) = \overline{g(\overline{s})}$로 정한 함수 $g^* : \mathbb{C} - \{0, 1\} \to \mathbb{C}$는 정칙이다. $z_0$이 정의역의 점이고 $z \ne z_0$이면 [[complex-conjugate]]의 (2)에 의해
$$
\begin{aligned}
&\frac{g^*(z) - g^*(z_0)}{z - z_0} \\
&\quad = \overline{\Bigl(\frac{g(\overline{z}) - g(\overline{z_0})}{\overline{z} - \overline{z_0}}\Bigr)}
\end{aligned}
$$
이고, 켤레를 취해도 두 수의 차의 절댓값은 변하지 않으므로 $z$가 $z_0$에 다가갈 때 이 값은 $\overline{g'(\overline{z_0})}$로 수렴하기 때문이다. [[completed-zeta-function]]의 (4)에 의해 $\Upsilon(s) = \overline{\Upsilon(\overline{s})} = (s - \overline{\rho})^m\,g^*(s)$이고 $g^*(\overline{\rho}) = \overline{g(\rho)} \ne 0$이므로, $\overline{\rho}$는 $\Upsilon$의 중복도 $m$인 영점이다. 앞의 결과를 $\overline{\rho}$에 쓰면 $1 - \overline{\rho}$도 그렇다. (2)에 의해 네 점은 모두 $\zeta$의 자명하지 않은 영점이고 중복도는 $m$이다.

$\rho = \sigma + iy$로 쓰면 네 점은 $\sigma + iy$, $(1 - \sigma) - iy$, $\sigma - iy$, $(1 - \sigma) + iy$이다. (3)에 의해 $y \ne 0$이므로 허수부가 $y$인 것과 $-y$인 것은 서로 다르다. 허수부가 같은 $\rho$와 $1 - \overline{\rho}$가 같은 것은 정확히 $\sigma = 1 - \sigma$, 곧 $\sigma = \frac{1}{2}$일 때이고, $\overline{\rho}$와 $1 - \rho$도 마찬가지이다.

**6단계: (5).** (가)와 (나)가 동치라는 것은 (2)이다. (가)를 가정하고 $\frac{1}{2} < \operatorname{Re} s$, $s \ne 1$이라 하자. $\zeta(s) = 0$이면 $\operatorname{Re} s > 0$이므로 $s$는 자명하지 않은 영점이고, (가)에 의해 $\operatorname{Re} s = \frac{1}{2}$이 되어 모순이다. 따라서 (다)가 성립한다. (다)를 가정하고 $\rho$를 자명하지 않은 영점이라 하자. (1)에 의해 $\rho \ne 1$이므로 (다)에 의해 $\operatorname{Re} \rho \le \frac{1}{2}$이다. (4)에 의해 $1 - \rho$도 자명하지 않은 영점이므로 같은 까닭으로 $1 - \operatorname{Re} \rho \le \frac{1}{2}$이다. 두 부등식에서 $\operatorname{Re} \rho = \frac{1}{2}$이고, (가)가 성립한다.
:::

## 예시와 반례

:::example[임계선 밖에 영점이 있다면]
$\rho = \frac{1}{4} + iy$가 자명하지 않은 영점이라고 가정해 봅시다. (4)에 의해 $\frac{3}{4} - iy$, $\frac{1}{4} - iy$, $\frac{3}{4} + iy$도 영점입니다. 이 네 점은 $\frac{1}{2}$을 가운데 둔 직사각형의 네 꼭짓점입니다. 이런 $y$가 있는지는 여기서 말하지 않습니다. 그런 $y$가 하나라도 있으면 리만 가설은 거짓입니다.
:::

:::example[임계선 위의 짝]
$\rho = \frac{1}{2} + iy$가 자명하지 않은 영점이면 $1 - \rho = \frac{1}{2} - iy = \overline{\rho}$입니다. 두 대칭이 같은 점을 주므로 새로 얻는 영점은 하나뿐입니다. 임계선 위의 영점을 찾을 때는 $y > 0$인 쪽만 찾으면 됩니다.
:::

:::counterexample[자명한 영점에 쓴 대칭]
$\rho = -2$이면 $1 - \rho = 3$입니다. $\zeta(-2) = 0$이지만 $\zeta(3) \ne 0$입니다. (4)의 $\rho$는 자명하지 않은 영점이어야 합니다. $-2$는 $\Upsilon$의 영점이 아니기 때문에 $\Upsilon$의 대칭이 $\zeta$의 영점을 옮겨 주지 않습니다. 켤레 쪽의 대칭은 $\overline{-2} = -2$라서 그대로 성립합니다.
:::

:::counterexample[(다)에서 뺀 점 1]
(다)의 조건 $s \ne 1$은 $\zeta(1)$이 $0$이라서 붙은 것이 아닙니다. $1$은 $\zeta$의 극이고 $\zeta(1)$이라는 값이 없습니다. 그래서 $1$은 영점인지 아닌지를 물을 수 있는 점이 아닙니다.
:::

## 역사와 맥락

Pérez-Marco가 옮긴 리만의 글에는 (임계선 위에 영점이 있다는 말을 다른 변수의 근이 실수라는 말로 바꾸어) "it is very likely that all roots are real"이라는 문장이 있고, 엄밀한 증명은 몇 번 시도해 보고 잠시 미루어 둔다는 말이 이어집니다. Pérez-Marco에 따르면 임계선 위에 영점이 무한히 많다는 것은 1914년에 하디(G. H. Hardy)가 증명했습니다. 이 강의는 하디의 결과를 증명하지 않습니다.

## 확인 질문

:::check[리만 가설은 이 항목의 정리인가요?]
(1)부터 (5)까지 가운데 리만 가설이 참이라고 말하는 것이 있나요?

**답.** 없습니다. (5)는 세 명제가 함께 참이거나 함께 거짓이라는 것만 말합니다. (1)은 영점이 띠 $0 < \operatorname{Re} s < 1$ 안에 있다는 것이고, 리만 가설은 그 띠의 가운데 직선 위에만 있다는 훨씬 강한 말입니다.
:::

:::check[띠의 오른쪽 절반만 보기]
$\frac{1}{2} < \operatorname{Re} s < 1$에서 $\zeta(s) \ne 0$임을 누가 증명했다고 합시다. 왼쪽 절반 $0 < \operatorname{Re} s < \frac{1}{2}$은 따로 확인해야 하나요?

**답.** 아닙니다. 왼쪽 절반에 영점 $\rho$가 있으면 (4)에 의해 $1 - \rho$가 오른쪽 절반의 영점이 되어 모순입니다. 그래서 오른쪽 절반만으로 리만 가설이 나옵니다.
:::

:::check[허수부가 3 이하인 영점]
$|\operatorname{Im} s| \le 3$이고 $\zeta(s) = 0$인 $s$는 무엇인가요?

**답.** 음의 짝수뿐입니다. 자명하지 않은 영점은 (3)에 의해 허수부의 절댓값이 $3$보다 크고, 자명한 영점은 허수부가 $0$입니다.
:::
