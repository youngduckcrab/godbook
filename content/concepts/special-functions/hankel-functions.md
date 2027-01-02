---
title: 한켈 함수와 노이만 함수
title_en: Hankel and Neumann Functions
aliases: [한켈 함수, 노이만 함수, 제2종 베셀 함수, 제1종 한켈 함수, 제3종 베셀 함수, Hankel function of the first kind, Neumann function, Bessel function of the second kind]
kind: definition
field: special-functions
msc: ["33C10", "34E05", "35J05"]
level: grad
summary: 베셀 방정식의 복소수값 해 가운데 멀리서 한쪽으로만 나가는 파동처럼 보이는 것이 꼭 하나임을 증명하고, 그것을 한켈 함수로, 그 허수부를 노이만 함수로 정한다. 론스키안과 점화식, 반정수 차수의 식, 원점 둘레에서 로그나 거듭제곱으로 커지는 크기를 구한다.
requires: [bessel-function, bessel-differential-equation, bessel-function-asymptotics, complex-number, complex-exponential-function, natural-logarithm, spherical-hankel-functions, derivative-and-monotonicity, derivative-of-complex-valued-function, p-integrals, improper-integral-of-complex-valued-function, calculus-of-complex-valued-improper-integrals, solution-space-of-order-n-equation, wronskian, equation-with-a-regular-singular-point, second-solution-at-a-regular-singular-point]
proof: full
sources:
  - ref: graessle-sauter-dtn-sphere
    loc: "4.2절 식 (4.14) p.11"
    checked: original
    note: "출처는 제1종 한켈 함수를 J_μ + iY_μ 로 쓰고, 그 절댓값을 (4.14)로 둔다. 이 항목의 기호는 Hk_ν = J_ν + iY_ν 이므로 뜻이 같다. 이 항목은 무한대에서의 모습으로 Hk_ν 를 먼저 정한 뒤 Y_ν 를 그 허수부로 둔다. 증명은 이 사이트에서 썼다."
  - ref: liu-sun-zhang-generalized-rellich
    loc: "2절 pp.2–3, 식 (2.6) p.3; 2.1절 식 (2.12) p.5"
    checked: original
    note: "평면의 헬름홀츠 방정식에서 차수가 n 인 제1종과 제2종 한켈 함수를 쓰고, 차수 0 의 것으로 기본해를 적는다. 차수 0 의 것의 도함수가 차수 1 의 것의 −1 배라는 등식은 (3)의 (i)의 마지막 말과 같고, 멀리에서의 점근식 (2.6)은 (2)의 (i)의 첫 식과 같다. 베셀 방정식의 해를 제1종과 제2종 한켈 함수의 일차결합으로 적는 (2.12)는 (2)의 (ii)의 꼴이다. 출처는 이것들을 증명 없이 쓴다."
  - ref: dionne-partial-differential-equations
    loc: "Review of some Special Functions 장, Bessel Functions 절, special_functions.tex:1459–1476"
    checked: original
    note: "제2종 베셀 함수 Y_ν 를 J_ν 와 J_{−ν} 의 식으로, 정수 차수에서는 그 극한으로 정하고 J_ν 와 일차독립인 해라고 적는다. 이 항목은 같은 이름의 함수를 한켈 함수의 허수부로 정한다."
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[26.6] Solving the Helmholtz equation in 1D/2D/3D 절, 식 (26.31)–(26.33) p.128"
    checked: original
    note: "평면의 그린 함수를 적으면서 H₀ = J₀ + iY₀ 로 두고, Y₀ 의 도함수가 −Y₁ 이라는 것과 멀리에서의 모습을 증명 없이 적는다. (3)의 (i)과 (2)의 (i)의 허수부이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\nu$는 $0$ 이상인 실수, $x$는 양수이다. 베셀 함수 $\operatorname{J}_\nu$는 [[bessel-function|베셀 함수]], 차수가 $\nu$인 베셀 방정식은 [[bessel-differential-equation|베셀 방정식]], $\omega_\nu(x) = x - \frac{\nu\pi}{2} - \frac{\pi}{4}$는 [[bessel-function-asymptotics|베셀 함수의 점근 전개]]의 것이고, [[complex-number|복소수]] $i$와 [[complex-exponential-function|복소수에서의 exp]], [[natural-logarithm|자연로그]] $\ln$을 쓴다. $y : (0, \infty) \to \mathbb{C}$의 실수부와 허수부가 모두 $(0, \infty)$에서 차수가 $\nu$인 베셀 방정식의 해일 때 $y$를 그 방정식의 **복소수값 해**라 한다.

**한켈 함수와 노이만 함수.** 아래 (1)에 의해
$$
\begin{aligned}
&\lim_{x \to \infty}\sqrt{\frac{\pi x}{2}}\,\operatorname{Hk}_\nu(x) \\
&\qquad\quad \cdot \exp\bigl(-i\omega_\nu(x)\bigr) = 1
\end{aligned}
$$
인 복소수값 해 $\operatorname{Hk}_\nu$가 꼭 하나 있다. 이것을 차수가 $\nu$인 (제1종) **한켈 함수**(Hankel function of the first kind)라 하고, $\operatorname{Y}_\nu = \operatorname{Im}\operatorname{Hk}_\nu$를 **노이만 함수**(Neumann function) 또는 제2종 베셀 함수라 한다. $m$이 자연수이면 $\operatorname{Hk}_{-m} = (-1)^m\operatorname{Hk}_m$으로 둔다.

다음이 성립한다.

1. (**존재와 유일성**)
   - (i) 위의 극한을 만족하는 복소수값 해는 꼭 하나이고 $\operatorname{Re}\operatorname{Hk}_\nu = \operatorname{J}_\nu$이다. 곧 $\operatorname{Hk}_\nu = \operatorname{J}_\nu + i\operatorname{Y}_\nu$이다.
   - (ii) $y$가 복소수값 해이고 $x \to \infty$일 때 $\sqrt{x}\,y(x) \to 0$이면 $y = 0$이다.
2. (**멀리에서의 모습과 론스키안**)
   - (i) $\nu$로 정해지는 실수 $C$가 있어 모든 $x \ge 1$에서
     $$
     \begin{aligned}
     &\Bigl|\sqrt{\frac{\pi x}{2}}\,\operatorname{Hk}_\nu(x) \\
     &\qquad - \exp\bigl(i\omega_\nu(x)\bigr)\Bigr| \le \frac{C}{x}, \\
     &\Bigl|\sqrt{\frac{\pi x}{2}}\,\operatorname{Hk}_\nu'(x) \\
     &\qquad - i\exp\bigl(i\omega_\nu(x)\bigr)\Bigr| \\
     &\qquad \le \frac{C}{x}
     \end{aligned}
     $$
     이다.
   - (ii) 모든 $x > 0$에서
     $$
     \begin{aligned}
     &\operatorname{J}_\nu(x)\operatorname{Y}_\nu'(x) - \operatorname{J}_\nu'(x)\operatorname{Y}_\nu(x) \\
     &\quad = \frac{2}{\pi x}
     \end{aligned}
     $$
     이다. 따라서 $\operatorname{Hk}_\nu$는 영점이 없고, 복소수값 해는 모두 복소수 $\alpha$, $\beta$에 의해 $\alpha\operatorname{Hk}_\nu + \beta\overline{\operatorname{Hk}_\nu}$ 꼴로 꼭 한 가지로 쓰인다.
3. (**점화식**)
   - (i)
     $$
     \begin{aligned}
     &\operatorname{Hk}_{\nu+1}(x) = \frac{\nu}{x}\operatorname{Hk}_\nu(x) \\
     &\quad - \operatorname{Hk}_\nu'(x), \\
     &\operatorname{Hk}_\nu(x) = \frac{\nu + 1}{x}\operatorname{Hk}_{\nu+1}(x) \\
     &\quad + \operatorname{Hk}_{\nu+1}'(x)
     \end{aligned}
     $$
     이다. 특히 $\operatorname{Hk}_0' = -\operatorname{Hk}_1$이다.
   - (ii) $\nu \ge 1$이거나 $\nu$를 아무 정수 $m$으로 바꾸면
     $$
     \begin{aligned}
     &\operatorname{Hk}_{\nu-1}(x) + \operatorname{Hk}_{\nu+1}(x) \\
     &\quad = \frac{2\nu}{x}\operatorname{Hk}_\nu(x)
     \end{aligned}
     $$
     이다.
   - (iii)
     $$
     \begin{aligned}
     &\operatorname{J}_\nu(x)\operatorname{Hk}_{\nu+1}(x) \\
     &\ - \operatorname{J}_{\nu+1}(x)\operatorname{Hk}_\nu(x) \\
     &\quad = -\frac{2i}{\pi x}
     \end{aligned}
     $$
     이다.
4. (**반정수 차수**) $n$이 $0$ 이상인 정수이면
   $$
   \operatorname{Hk}_{n+1/2}(x) = \sqrt{\frac{2x}{\pi}}\,\mathsf{h}_n(x)
   $$
   이다. $\mathsf{h}_n$은 [[spherical-hankel-functions|구면 한켈 함수]]이다.
5. (**원점 둘레**) $0$에서 오른쪽에서 다음이 성립한다.
   - (i) $\operatorname{Hk}_0(x) - \dfrac{2i}{\pi}\ln x$는 실수부가 $1$인 어떤 복소수로 수렴하고, $x\operatorname{Hk}_0'(x)$는 $\dfrac{2i}{\pi}$로 수렴한다.
   - (ii) $m$이 자연수이면 $x^m\operatorname{Hk}_m(x)$는 $-\dfrac{i\,2^m(m - 1)!}{\pi}$로 수렴한다. 따라서 $|\operatorname{Hk}_m(x)|$는 $0^+$에서 $\infty$로 발산한다.
:::

:::english
Let $\nu \ge 0$ be real and $x > 0$. The Bessel functions $\operatorname{J}_\nu$, Bessel's equation of order $\nu$ and $\omega_\nu(x) = x - \frac{\nu\pi}{2} - \frac{\pi}{4}$ are those of the corresponding entries. A function $y : (0, \infty) \to \mathbb{C}$ whose real and imaginary parts both solve Bessel's equation of order $\nu$ on $(0, \infty)$ is called a **complex-valued solution**.

**Hankel and Neumann functions.** By (1) there is exactly one complex-valued solution $\operatorname{Hk}_\nu$ with
$$
\begin{aligned}
&\lim_{x \to \infty}\sqrt{\frac{\pi x}{2}}\,\operatorname{Hk}_\nu(x) \\
&\qquad\quad \cdot \exp\bigl(-i\omega_\nu(x)\bigr) = 1 .
\end{aligned}
$$
It is the **Hankel function of the first kind** of order $\nu$, and $\operatorname{Y}_\nu = \operatorname{Im}\operatorname{Hk}_\nu$ is the **Neumann function**, or Bessel function of the second kind. For a positive integer $m$ put $\operatorname{Hk}_{-m} = (-1)^m\operatorname{Hk}_m$.

The following hold.

1. (**Existence and uniqueness**)
   - (i) Exactly one complex-valued solution has the limit above, and $\operatorname{Re}\operatorname{Hk}_\nu = \operatorname{J}_\nu$. That is, $\operatorname{Hk}_\nu = \operatorname{J}_\nu + i\operatorname{Y}_\nu$.
   - (ii) If $y$ is a complex-valued solution and $\sqrt{x}\,y(x) \to 0$ as $x \to \infty$, then $y = 0$.
2. (**Behaviour far away and Wronskian**)
   - (i) There is a real $C$, determined by $\nu$, such that for all $x \ge 1$
     $$
     \begin{aligned}
     &\Bigl|\sqrt{\frac{\pi x}{2}}\,\operatorname{Hk}_\nu(x) \\
     &\qquad - \exp\bigl(i\omega_\nu(x)\bigr)\Bigr| \le \frac{C}{x}, \\
     &\Bigl|\sqrt{\frac{\pi x}{2}}\,\operatorname{Hk}_\nu'(x) \\
     &\qquad - i\exp\bigl(i\omega_\nu(x)\bigr)\Bigr| \\
     &\qquad \le \frac{C}{x}.
     \end{aligned}
     $$
   - (ii) For all $x > 0$
     $$
     \begin{aligned}
     &\operatorname{J}_\nu(x)\operatorname{Y}_\nu'(x) - \operatorname{J}_\nu'(x)\operatorname{Y}_\nu(x) \\
     &\quad = \frac{2}{\pi x}.
     \end{aligned}
     $$
     Hence $\operatorname{Hk}_\nu$ has no zero, and every complex-valued solution is $\alpha\operatorname{Hk}_\nu + \beta\overline{\operatorname{Hk}_\nu}$ for exactly one pair of complex numbers $\alpha$, $\beta$.
3. (**Recurrences**)
   - (i)
     $$
     \begin{aligned}
     &\operatorname{Hk}_{\nu+1}(x) = \frac{\nu}{x}\operatorname{Hk}_\nu(x) \\
     &\quad - \operatorname{Hk}_\nu'(x), \\
     &\operatorname{Hk}_\nu(x) = \frac{\nu + 1}{x}\operatorname{Hk}_{\nu+1}(x) \\
     &\quad + \operatorname{Hk}_{\nu+1}'(x).
     \end{aligned}
     $$
     In particular $\operatorname{Hk}_0' = -\operatorname{Hk}_1$.
   - (ii) If $\nu \ge 1$, or if $\nu$ is replaced by any integer $m$,
     $$
     \begin{aligned}
     &\operatorname{Hk}_{\nu-1}(x) + \operatorname{Hk}_{\nu+1}(x) \\
     &\quad = \frac{2\nu}{x}\operatorname{Hk}_\nu(x).
     \end{aligned}
     $$
   - (iii)
     $$
     \begin{aligned}
     &\operatorname{J}_\nu(x)\operatorname{Hk}_{\nu+1}(x) \\
     &\ - \operatorname{J}_{\nu+1}(x)\operatorname{Hk}_\nu(x) \\
     &\quad = -\frac{2i}{\pi x}.
     \end{aligned}
     $$
4. (**Half-integer orders**) For a nonnegative integer $n$
   $$
   \operatorname{Hk}_{n+1/2}(x) = \sqrt{\frac{2x}{\pi}}\,\mathsf{h}_n(x),
   $$
   where $\mathsf{h}_n$ is the spherical Hankel function.
5. (**Near the origin**) As $x$ tends to $0$ from the right:
   - (i) $\operatorname{Hk}_0(x) - \dfrac{2i}{\pi}\ln x$ converges to a complex number with real part $1$, and $x\operatorname{Hk}_0'(x)$ converges to $\dfrac{2i}{\pi}$.
   - (ii) For a positive integer $m$, $x^m\operatorname{Hk}_m(x)$ converges to $-\dfrac{i\,2^m(m - 1)!}{\pi}$. Hence $|\operatorname{Hk}_m(x)|$ diverges to $\infty$ at $0^+$.
:::

## 직관

평면의 둥근 물체에서 퍼져 나가는 파동을 각도별로 나누면 반지름의 함수는 베셀 방정식을 만족합니다. 베셀 함수 $\operatorname{J}_\nu$는 중심에서 유계인 해이고, 멀리서는 $\sqrt{\frac{2}{\pi x}}\cos\omega_\nu(x)$처럼 떱니다. 코사인은 나가는 파동 $\exp(i\omega_\nu)$와 들어오는 파동 $\exp(-i\omega_\nu)$를 반씩 섞은 것이라 바깥으로 나가기만 하는 파동을 나타내지 못합니다. 그래서 $\cos$에 $i\sin$을 더해 $\exp$를 만들듯이, 멀리서 $\sqrt{\frac{2}{\pi x}}\sin\omega_\nu(x)$처럼 떠는 해 $\operatorname{Y}_\nu$를 찾아 $\operatorname{J}_\nu + i\operatorname{Y}_\nu$를 만듭니다.

그런 해가 정말 있을까요? 2계 방정식의 해는 멀리서의 진폭과 위상으로 정해진다는 것이 (1)의 내용입니다. 해마다 멀리서의 모습을 복소수 하나로 적으면, 실수값 해의 공간(2차원)과 복소수 전체(실수로 2차원)가 일대일로 대응합니다. 그러므로 바라는 진폭과 위상을 가진 해가 언제나 하나씩 있습니다.

차수가 반정수이면 세 차원의 구면 한켈 함수가 되어 유한한 식으로 적힙니다. 정수 차수에는 그런 식이 없고, 원점 둘레에서 $\operatorname{Hk}_0$은 로그로 커집니다. 로그는 평면의 라플라시안의 기본해에서 나온 것과 같은 크기입니다. 원점 가까이에서는 진동이 아직 보이지 않아 파동이 정전기의 퍼텐셜처럼 보이는 것입니다.

## 증명

:::idea
$V = \sqrt{\frac{\pi x}{2}}\,y$로 바꾸면 방정식은 $V'' + V = \frac{k}{x^2}V$가 된다. 오른쪽이 적분가능하게 작으므로 $\exp(-ix)(V - iV')$은 $x \to \infty$일 때 극한을 갖는다. 이 극한을 $\lambda(y)$라 하면 $\lambda$는 실수값 해 공간에서 $\mathbb{C}$로 가는 실선형사상이고, 단사임을 보이면 차원에 의해 전단사이다.
:::

:::hint
$\lambda(y) = 0$이면 $E = V^2 + V'^2$은 $0$으로 간다. 그런데 $E\exp\bigl(-\frac{|k|}{x}\bigr)$은 단조증가이다.
:::

:::hint
(3)은 오른쪽의 함수가 차수 $\nu + 1$의 방정식을 만족하고 멀리서 바른 극한을 갖는다는 것을 보이면 (1)의 유일성에서 나온다.
:::

:::proof
**1단계: 멀리서의 진폭.** $y$를 차수가 $\nu$인 방정식의 실수값 해라 하고 $k = \nu^2 - \frac{1}{4}$, $V(x) = \sqrt{\frac{\pi x}{2}}\,y(x)$로 두자. [[bessel-differential-equation|베셀 방정식]]의 (4)에 의해 $V'' + V = \frac{k}{x^2}V$이다. $E = V^2 + V'^2$으로 두면 $E' = \frac{2k}{x^2}VV'$이고 $2|VV'| \le E$이므로
$$
-\frac{|k|}{x^2}E \le E' \le \frac{|k|}{x^2}E
$$
이다. $\exp\bigl(\pm\frac{|k|}{x}\bigr)$의 도함수는 $\mp\frac{|k|}{x^2}\exp\bigl(\pm\frac{|k|}{x}\bigr)$이므로, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해
$$
\begin{aligned}
&E\exp\Bigl(\frac{|k|}{x}\Bigr)\text{는 단조감소,} \\
&E\exp\Bigl(-\frac{|k|}{x}\Bigr)\text{는 단조증가}
\end{aligned}
$$
이다. 이것을 식 1이라 부른다. 앞의 것에서, $[1, \infty)$에서 $|V| \le M$이고 $|V'| \le M$인 실수 $M$이 있다.

$Z(x) = \exp(-ix)\bigl(V(x) - iV'(x)\bigr)$로 두자. [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (5)와 (8)에 의해
$$
\begin{aligned}
Z' &= \exp(-ix)\bigl(-iV - V' \\
&\qquad + V' - iV''\bigr) \\
&= -\frac{ik}{x^2}\exp(-ix)V
\end{aligned}
$$
이므로 $x \ge 1$에서 $|Z'(x)| \le \frac{|k|M}{x^2}$이다. [[p-integrals|p-적분]]의 (1), [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (6)의 (i), [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (4)에 의해 $Z$는 $x \to \infty$일 때 어떤 복소수로 수렴한다. 이 극한을 $\lambda(y)$로 쓰면 $|Z(x) - \lambda(y)| \le \frac{|k|M}{x}$이고, $|\exp(ix)| = 1$이므로 모든 $x \ge 1$에서
$$
\begin{aligned}
&\bigl|V(x) - \operatorname{Re}\bigl(\lambda(y)\exp(ix)\bigr)\bigr| \\
&\quad \le \frac{|k|M}{x}, \\
&\bigl|V'(x) + \operatorname{Im}\bigl(\lambda(y)\exp(ix)\bigr)\bigr| \\
&\quad \le \frac{|k|M}{x}
\end{aligned}
$$
이다. 이것을 식 2라 부른다.

**2단계: $\lambda$는 전단사이다.** 실수값 해 전체의 공간을 $\mathcal{N}$이라 하자. $\mathcal{N}$은 실수 위의 $2$차원 벡터공간이다([[solution-space-of-order-n-equation|n계 선형 방정식의 해 공간]]의 (3)). $V$는 $y$에 대하여 선형이므로 $\lambda : \mathcal{N} \to \mathbb{C}$는 실수 위의 선형사상이다. $\lambda(y) = 0$이면 식 2에 의해 $V$와 $V'$은 $x \to \infty$일 때 $0$으로 가고 $E$도 그렇다. 그러면 $E\exp\bigl(-\frac{|k|}{x}\bigr)$은 $0$ 이상이고 식 1에 의해 단조증가인데 $0$으로 가므로 모든 $x > 0$에서 $0$이다. 따라서 $E = 0$이고 $y = 0$이다. 곧 $\lambda$는 단사이다. $\mathbb{C}$도 실수 위에서 $2$차원이므로 $\lambda$는 전단사이다.

또 다음을 적어 둔다. $y \in \mathcal{N}$이고 $V(x) \to 0$이면 식 2에 의해 $\operatorname{Re}\bigl(\lambda(y)\exp(ix)\bigr) \to 0$이다. 자연수 $l$에 대하여 $x = 2\pi l$과 $x = 2\pi l - \frac{\pi}{2}$를 넣으면 이 값은 $\operatorname{Re}\lambda(y)$와 $\operatorname{Im}\lambda(y)$이므로 $\lambda(y) = 0$이고 $y = 0$이다. 복소수값 해에는 실수부와 허수부에 따로 쓴다. 이것이 (1)의 (ii)이다.

**3단계: (1)의 (i)과 (2)의 (i).** $\zeta = \exp\bigl(-\frac{i\nu\pi}{2} - \frac{i\pi}{4}\bigr)$로 두면 $\zeta\exp(ix) = \exp(i\omega_\nu(x))$이다. [[bessel-function-asymptotics|베셀 함수의 점근 전개]]의 (1)에 의해 $y = \operatorname{J}_\nu$일 때 $V(x) - \operatorname{Re}(\zeta\exp(ix)) \to 0$이다. 식 2와 견주고 2단계 끝의 논법을 쓰면 $\lambda(\operatorname{J}_\nu) = \zeta$이다. 2단계에 의해 $\lambda(y) = -i\zeta$인 $y \in \mathcal{N}$이 꼭 하나 있다. 그것을 $\operatorname{Y}$로 쓰고 $H = \operatorname{J}_\nu + i\operatorname{Y}$로 두자. $\theta = \omega_\nu(x)$로 쓰면
$$
\begin{aligned}
\operatorname{Re}\bigl(\zeta\exp(ix)\bigr) &= \cos\theta, \\
\operatorname{Im}\bigl(\zeta\exp(ix)\bigr) &= \sin\theta, \\
\operatorname{Re}\bigl(-i\zeta\exp(ix)\bigr) &= \sin\theta, \\
\operatorname{Im}\bigl(-i\zeta\exp(ix)\bigr) &= -\cos\theta
\end{aligned}
$$
이므로, $V_H = \sqrt{\frac{\pi x}{2}}\,H$에 대하여 식 2에서 $x \ge 1$일 때 $V_H - \exp(i\theta)$와 $V_H' - (-\sin\theta + i\cos\theta) = V_H' - i\exp(i\theta)$의 절댓값은 $\frac{1}{x}$의 상수배 이하이다. 또
$$
\sqrt{\frac{\pi x}{2}}\,H' = V_H' - \frac{1}{2x}V_H
$$
이고 $V_H$는 $[1, \infty)$에서 유계이므로 $H$는 (2)의 (i)의 두 어림을 만족하고, 특히 정의의 극한을 만족한다. 정의의 극한을 만족하는 복소수값 해가 또 있으면 둘의 차는 (1)의 (ii)의 가정을 만족하므로 $0$이다. 따라서 $\operatorname{Hk}_\nu = H$이고 $\operatorname{Re}\operatorname{Hk}_\nu = \operatorname{J}_\nu$, $\operatorname{Y}_\nu = \operatorname{Y}$이다.

**4단계: (2)의 (ii).** $W = \operatorname{J}_\nu\operatorname{Y}_\nu' - \operatorname{J}_\nu'\operatorname{Y}_\nu = \operatorname{Im}\bigl(\overline{\operatorname{Hk}_\nu}\operatorname{Hk}_\nu'\bigr)$이다. 방정식에서 $W' = -\frac{1}{x}W$이므로 $xW$는 상수이다. (2)의 (i)에 의해 $\frac{\pi x}{2}\overline{\operatorname{Hk}_\nu}\operatorname{Hk}_\nu' \to i$이므로 $\frac{\pi x}{2}W = 1$이다. $W$에는 영점이 없으므로 $\operatorname{J}_\nu$와 $\operatorname{Y}_\nu$는 함께 $0$이 되지 않고, [[wronskian|론스키안]]의 (4)에 의해 $\mathcal{N}$의 기저이다. 복소수값 해의 실수부와 허수부를 이 기저로 쓰고 $\operatorname{J}_\nu = \frac{1}{2}(\operatorname{Hk}_\nu + \overline{\operatorname{Hk}_\nu})$, $\operatorname{Y}_\nu = \frac{1}{2i}(\operatorname{Hk}_\nu - \overline{\operatorname{Hk}_\nu})$를 넣으면 나머지가 나온다.

**5단계: (3).** $y$를 차수 $\nu$의 복소수값 해라 하고 $z = \frac{\nu}{x}y - y'$으로 두자. 방정식에서 $y'' = -\frac{1}{x}y' - \bigl(1 - \frac{\nu^2}{x^2}\bigr)y$를 넣으면
$$
\begin{aligned}
z' &= \frac{\nu + 1}{x}y' \\
&\quad + \Bigl(1 - \frac{\nu(\nu + 1)}{x^2}\Bigr)y
\end{aligned}
$$
이고, 따라서 $y = \frac{\nu+1}{x}z + z'$이다. 이것을 $y' = \frac{\nu}{x}y - z$의 양쪽에 넣으면
$$
\begin{aligned}
&-\frac{\nu + 1}{x^2}z + \frac{\nu + 1}{x}z' + z'' \\
&\ = \frac{\nu(\nu + 1)}{x^2}z + \frac{\nu}{x}z' - z
\end{aligned}
$$
이고, 정리하면 $z'' + \frac{1}{x}z' + \bigl(1 - \frac{(\nu+1)^2}{x^2}\bigr)z = 0$이다. $y = \operatorname{Hk}_\nu$로 두자. $\omega_{\nu+1} = \omega_\nu - \frac{\pi}{2}$이므로 $\exp(-i\omega_{\nu+1}) = i\exp(-i\omega_\nu)$이고, (2)의 (i)에 의해
$$
\begin{aligned}
&\sqrt{\frac{\pi x}{2}}\,z(x)\exp\bigl(-i\omega_{\nu+1}(x)\bigr) \\
&\quad \to i \cdot (-i) = 1
\end{aligned}
$$
이다. (1)에 의해 $z = \operatorname{Hk}_{\nu+1}$이다. 이것이 (i)의 첫째 식이고, 둘째 식은 $y = \frac{\nu+1}{x}z + z'$이다. $\nu \ge 1$일 때 첫째 식과, 둘째 식에서 $\nu$를 $\nu - 1$로 바꾼 것을 더하면 (ii)이다. $m$이 음의 정수일 때에는 $\operatorname{Hk}_{-m}$의 정의로 양의 정수의 경우에서 나오고, $m = 0$이면 $\operatorname{Hk}_{-1} + \operatorname{Hk}_1 = 0$이다.

$\operatorname{J}_\nu$도 (i)의 첫째 식과 같은 식을 만족하므로(실수부를 읽는다) (iii)의 왼쪽은
$$
\begin{aligned}
&\operatorname{J}_\nu'\operatorname{Hk}_\nu - \operatorname{J}_\nu\operatorname{Hk}_\nu' \\
&\quad = i\bigl(\operatorname{J}_\nu'\operatorname{Y}_\nu - \operatorname{J}_\nu\operatorname{Y}_\nu'\bigr)
\end{aligned}
$$
이고, (2)의 (ii)에 의해 $-\frac{2i}{\pi x}$이다.

**6단계: (4).** $y = \sqrt{\frac{2x}{\pi}}\,\mathsf{h}_n$으로 두면 $\sqrt{x}\,y = \sqrt{\frac{2}{\pi}}\,x\mathsf{h}_n$이다. [[spherical-hankel-functions|구면 한켈 함수]]의 (1)의 (ii)에 의해 $(x\mathsf{h}_n)'' + \bigl(1 - \frac{n(n+1)}{x^2}\bigr)x\mathsf{h}_n = 0$이고 $n(n + 1) = \bigl(n + \frac{1}{2}\bigr)^2 - \frac{1}{4}$이므로, 베셀 방정식의 (4)에 의해 $y$는 차수 $n + \frac{1}{2}$의 복소수값 해이다. $\sqrt{\frac{\pi x}{2}}\,y = x\mathsf{h}_n$이고 $\omega_{n+1/2}(x) = x - \frac{(n+1)\pi}{2}$이므로 $\exp(-i\omega_{n+1/2}(x)) = i^{n+1}\exp(-ix)$이다. 구면 한켈 함수의 (1)의 (iv)에 의해 정의의 극한은 $i^{n+1}(-i)^{n+1} = 1$이다. (1)에 의해 $y = \operatorname{Hk}_{n+1/2}$이다.

**7단계: (5).** 차수 $0$의 베셀 방정식 $x^2y'' + xy' + x^2y = 0$은 $p = 1$, $q = x^2$인 [[equation-with-a-regular-singular-point|확정 특이점을 갖는 방정식]]이고, 결정방정식 $\rho^2 = 0$의 근은 $0$뿐이다. $\operatorname{J}_0$은 상수항이 $1$인 멱급수이므로 그 프로베니우스 급수해이다. [[second-solution-at-a-regular-singular-point|확정 특이점에서의 둘째 해]]의 (2)와 (4)에 의해, 상수항이 $0$이고 모든 점에서 수렴하는 멱급수 $g$가 있어 $\operatorname{J}_0$과 $y_2 = \operatorname{J}_0\ln x + g$는 실수값 해의 기저이다. $\operatorname{Y}_0 = \alpha\operatorname{J}_0 + \beta y_2$인 실수 $\alpha$, $\beta$를 잡자. 두 멱급수는 원점 둘레에서 미분가능하고 $\operatorname{J}_0$은 짝수 차수의 항만 가지므로, $0 < x \le 1$에서 $|\operatorname{J}_0(x) - 1| \le C_0x^2$이고 $|\operatorname{J}_0'(x)| \le C_0x$인 실수 $C_0$이 있다. 따라서 $x \to 0+$일 때
$$
\begin{aligned}
&y_2(x) - \ln x \\
&\quad = (\operatorname{J}_0(x) - 1)\ln x + g(x) \to 0, \\
&xy_2'(x) = x\operatorname{J}_0'(x)\ln x \\
&\qquad\qquad + \operatorname{J}_0(x) + xg'(x) \to 1, \\
&x\operatorname{J}_0'(x)y_2(x) \to 0
\end{aligned}
$$
이다. (2)의 (ii)에 의해 $x(\operatorname{J}_0\operatorname{Y}_0' - \operatorname{J}_0'\operatorname{Y}_0) = \frac{2}{\pi}$인데, 이 왼쪽은 $\beta x(\operatorname{J}_0y_2' - \operatorname{J}_0'y_2)$이고 $\beta$로 간다. 그러므로 $\beta = \frac{2}{\pi}$이다. $\operatorname{Hk}_0 = \operatorname{J}_0 + i\operatorname{Y}_0$이므로 $\operatorname{Hk}_0(x) - \frac{2i}{\pi}\ln x \to 1 + i\alpha$이고 $x\operatorname{Hk}_0'(x) \to \frac{2i}{\pi}$이다. 이것이 (i)이다.

(3)의 (i)에 의해 $x\operatorname{Hk}_1(x) = -x\operatorname{Hk}_0'(x) \to -\frac{2i}{\pi}$이므로 (ii)는 $m = 1$에서 성립한다. $m$ 이하의 자연수에서 성립하면 (3)의 (ii)에 의해
$$
\begin{aligned}
&x^{m+1}\operatorname{Hk}_{m+1}(x) \\
&\ = 2m\,x^m\operatorname{Hk}_m(x) \\
&\qquad - x^2 \cdot x^{m-1}\operatorname{Hk}_{m-1}(x)
\end{aligned}
$$
이고, 오른쪽의 둘째 항은 $0$으로 간다. $m = 1$이면 $x^2\ln x \to 0$이기 때문이고 $m \ge 2$이면 $x^{m-1}\operatorname{Hk}_{m-1}$이 수렴하기 때문이다. 따라서 극한은 $-2m \cdot \frac{i\,2^m(m-1)!}{\pi} = -\frac{i\,2^{m+1}m!}{\pi}$이다.
:::

## 예시와 반례

:::example[베셀 함수의 영점에서의 값]
$x_0 = j_{0,1}$을 $\operatorname{J}_0$의 첫째 양의 영점이라 합시다. $\operatorname{J}_0(x_0) = 0$이고 $\operatorname{J}_0' = -\operatorname{J}_1$이므로 (2)의 (ii)에서 $\operatorname{J}_1(x_0)\operatorname{Y}_0(x_0) = \frac{2}{\pi x_0}$이고
$$
\operatorname{Hk}_0(x_0) = \frac{2i}{\pi x_0\operatorname{J}_1(x_0)}
$$
입니다. $x_0 \approx 2.4048$, $\operatorname{J}_1(x_0) \approx 0.5191$을 넣으면 $\operatorname{Hk}_0(x_0) \approx 0.5099\,i$입니다. 반지름이 $\frac{x_0}{k}$인 원판은 안에서 공명을 일으키지만, 같은 원판의 바깥 문제에서 이 차수의 계수를 구할 때 나누는 수는 크기가 $0.51$쯤이므로 $0$으로 나누는 일이 생기지 않습니다.
:::

:::example[멀리에서의 어림이 얼마나 맞는가]
$x = 5$에서
$$
\begin{aligned}
&\operatorname{Hk}_0(5) \approx -0.1776 - 0.3085\,i, \\
&\sqrt{\frac{2}{5\pi}}\exp\bigl(i\omega_0(5)\bigr) \\
&\quad \approx -0.1704 - 0.3135\,i
\end{aligned}
$$
입니다. 크기가 $0.36$쯤인 수에서 차가 $0.009$쯤이므로 벌써 몇 퍼센트 안에서 맞습니다. 차수가 크면 더 멀리 가야 이만큼 맞습니다.
:::

:::counterexample[극한의 조건 없이 허수부만 바꾸면]
$\operatorname{J}_\nu + i\operatorname{Y}_\nu + i\operatorname{J}_\nu$도 복소수값 해이고 실수부는 $\operatorname{J}_\nu$입니다. 그러나 멀리서 $\exp(i\omega_\nu) + i\cos\omega_\nu$처럼 되어 들어오는 파동 $\exp(-i\omega_\nu)$가 섞입니다. 실수부가 $\operatorname{J}_\nu$라는 것만으로는 한켈 함수가 정해지지 않습니다.
:::

:::counterexample[원점에서 커지는 것은 허수부이다]
$\operatorname{Hk}_m$은 원점에서 한없이 커지지만 실수부 $\operatorname{J}_m$은 유계입니다. 커지는 것은 허수부 $\operatorname{Y}_m$뿐입니다. 거꾸로 $\operatorname{Hk}_\nu$의 $0$이 아닌 상수배 가운데 원점에서 유계인 것은 없으므로, 원점까지 포함한 영역에서는 $\operatorname{Hk}_\nu$를 쓸 수 없습니다.
:::

(5)의 (i)의 극한의 허수부는 수치로 약 $-0.0738$이고, 오일러 상수 $\gamma$로 $\frac{2}{\pi}(\gamma - \ln 2)$라고 적히는 것으로 알려져 있습니다. 이 사이트에서는 이 값을 증명하지 않고 쓰지도 않습니다.

## 확인 질문

:::check[켤레 $\overline{\operatorname{Hk}_\nu}$는 어떤 극한으로 정해지나요?]
$\sqrt{\frac{\pi x}{2}}\,y(x)\exp(i\omega_\nu(x)) \to 1$인 복소수값 해입니다. 정의의 극한에 켤레를 취하면 됩니다. 들어오는 파동을 나타냅니다.
:::

:::check[$\nu = \frac{1}{2}$일 때 (2)의 (i)의 상수 $C$를 첫째 부등식에서 $0$으로 잡을 수 있나요?]
잡을 수 있습니다. $\sqrt{\frac{\pi x}{2}}\,\operatorname{Hk}_{1/2}(x) = x\mathsf{h}_0(x) = -i\exp(ix)$이고 $\omega_{1/2}(x) = x - \frac{\pi}{2}$이므로 둘은 같습니다. 둘째 부등식에서는 $\frac{1}{2x}$만큼의 차가 있어 $C \ge \frac{1}{2}$이어야 합니다.
:::
