---
title: 분포의 특성함수
title_en: "The Characteristic Function of a Distribution"
aliases: ["특성함수(확률론)", "분포함수의 특성함수", "확률변수의 특성함수", "복소수값 확률변수의 기댓값", "characteristic function", "characteristic function of a random variable", "Fourier transform of a distribution"]
kind: definition
field: probability
msc: ["60E10", "42A38"]
level: grad
summary: "분포함수의 특성함수를 exp(itx) 의 평균으로 정의한다. 고른 연속, 독립인 합에서 곱이 되는 것, 적률이 있을 때의 미분과 둘째 차수까지의 어림, 표준정규 누적함수의 특성함수, 먼 곳의 무게를 0 근처의 특성함수로 누르는 부등식을 증명한다."
requires: [distribution-function-and-stieltjes-mean, law-of-a-random-variable, probability-space, independence-of-sigma-algebras, expectation-of-independent-products, integrable-function-for-a-measure, linearity-of-the-measure-integral, dominated-convergence-theorem-for-integrals, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, complex-conjugate, complex-exponential-function, addition-law-of-complex-exponential, cosine-and-sine, derivatives-of-cosine-and-sine, complex-factor-theorem, continuity-of-complex-operations, derivative-of-complex-valued-function, integral-of-complex-valued-function, fundamental-theorem-for-complex-valued-functions, properties-of-integral-of-complex-valued-function, trigonometric-values-and-pi-estimates, standard-normal-cumulative-function, standard-normal-density, fourier-transform, fourier-transform-of-gaussian, bounded-function, continuous-function]
proof: full
sources:
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "Definition 3.3.1, Theorem 3.3.2, Example 3.3.4, Theorem 3.3.5 (pp.40–41)"
    checked: original
    note: "정의는 출처와 같다. (3)의 (iii), (iv)는 출처 Theorem 3.3.2, (5)는 출처 Example 3.3.4 에서 평균이 0 인 경우이다. 출처 Theorem 3.3.5 는 기댓값과 미분의 순서를 바꾼 식으로 0 에서의 도함수를 구하고, 이 항목의 (4)는 그 바꿈을 지배 수렴 정리로 증명한다."
  - ref: moshayedi-lectures-on-probability-theory
    loc: "2장 4절 Definition 4.1, Remark 4.2, 4.3, Lemma 4.5 (p.37–38), Proposition 4.6, Remark 4.7 (p.38), 2장 5.2.1절 (p.43–44)"
    checked: original
    note: "출처는 ℝᵈ 값 확률변수에서 정의한다. 정규분포의 특성함수를 출처 Lemma 4.5 는 미분방정식으로 구하고, 이 항목은 앞 강의의 푸리에 변환을 쓴다. 5.2.1절은 독립인 것과 묶은 특성함수가 각각의 특성함수의 곱인 것이 같다고 적으며, (3)의 (iv)는 그 가운데 합의 특성함수에 쓰는 쪽이다."
  - ref: mathlib4-measure-theoretic-probability
    loc: "MeasureTheory/Measure/IntegralCharFun.lean:45, 95; MeasureTheory/Measure/CharacteristicFunction/TaylorExpansion.lean:149"
    checked: original
    note: "(6)은 출처 95행과 같은 종류의 부등식이다. 출처는 r < |x| 인 점의 측도를 −2/r 부터 2/r 까지의 적분으로 누르며, 이 항목의 글자로는 r 과 2/r 의 자리를 바꾼 것이다. 출처 149행은 기댓값 0, 분산 1 일 때의 둘째 차수까지의 전개이다."
  - ref: guney-theory-of-statistics
    loc: "6.1절 Definition 6.3, 6.2절 Proposition 6.4 (p.42–43), Theorem 6.7 의 증명 Step 1 (p.44), Proposition 6.8 (p.44–45), 6.3절 Theorem 6.11 의 증명 (a), (b) (p.46), 6.5절 Example 6.18 (p.48)"
    checked: original
    note: "Proposition 6.4 는 (3)에, Proposition 6.8 은 (4)에 해당하며 지배 수렴 정리를 쓰는 길도 같다. 출처는 적률이 k 차까지 있는 경우를 함께 다루고, 이 항목은 둘째 차수까지만 다룬다. (a)는 (2)의 (iv), (b)의 첫 부등식은 (2)의 (iii)이다. Step 1 은 (6)과 같은 부등식을 |X| 의 꼬리로 적은 것이다. Example 6.18 은 표준정규의 특성함수를 미분방정식으로 구한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
분포함수 $F$에 대한 유계 연속함수의 평균 $I_F$는 [[distribution-function-and-stieltjes-mean|분포함수와 그에 대한 평균]]의 것이고, 확률변수, $\mathbb{E}$, 분산이 있다는 것은 [[probability-space|확률공간과 확률변수]]의 것이며, 독립은 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이다. 복소수와 $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number|복소수]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]], 절댓값은 [[modulus-of-complex-number|복소수의 절댓값]], $\exp$는 [[complex-exponential-function|복소 지수함수]], 복소수의 열의 곱은 [[complex-factor-theorem|복소 인수 정리와 인수분해]]의 것이다. 실변수 복소수값 함수의 미분과 적분은 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]과 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 것이다. 아래에서 $F$는 분포함수이고 $X$는 확률변수이며, $s$, $t$는 실수이다.

**복소수값의 평균.** $f : \mathbb{R} \to \mathbb{C}$가 유계이고 연속이면
$$
I_F(f) = I_F(\operatorname{Re} f) + i\,I_F(\operatorname{Im} f)
$$
로 둔다. 확률공간 위의 함수 $Z : \Omega \to \mathbb{C}$의 실수부와 허수부가 모두 적분가능한 확률변수일 때 $Z$가 **적분가능하다**고 하고 $\mathbb{E}(Z) = \mathbb{E}(\operatorname{Re} Z) + i\,\mathbb{E}(\operatorname{Im} Z)$로 둔다.

**특성함수.** $x$에서의 값이 $\exp(itx) = \cos(tx) + i\sin(tx)$인 함수의 $F$에 대한 평균을 $\varphi_F(t)$로 쓰고, 함수 $\varphi_F : \mathbb{R} \to \mathbb{C}$를 $F$의 **특성함수**(characteristic function)라 한다. 확률변수 $X$의 특성함수는
$$
\varphi_X(t) = \mathbb{E}(\exp(itX))
$$
로 정한 $\varphi_X : \mathbb{R} \to \mathbb{C}$이다. $\varphi$는 늘 아래첨자와 함께 쓰며, 아래첨자가 없는 표준정규 밀도함수의 $\varphi$와 다르다.

다음이 성립한다.

1. (복소수값의 평균의 성질)
   - (i) 유계 연속인 $f$, $g : \mathbb{R} \to \mathbb{C}$와 복소수 $c$, $d$에서 $I_F(cf + dg) = c\,I_F(f) + d\,I_F(g)$이고 $|I_F(f)| \le I_F(|f|)$이다. 적분가능한 $Z$, $W : \Omega \to \mathbb{C}$에서도 $\mathbb{E}(cZ + dW) = c\,\mathbb{E}(Z) + d\,\mathbb{E}(W)$이고 $|\mathbb{E}(Z)| \le \mathbb{E}(|Z|)$이다.
   - (ii) $F_X = F$이면 유계 연속인 모든 $f : \mathbb{R} \to \mathbb{C}$에서 $I_F(f) = \mathbb{E}(f(X))$이다. 특히 $\varphi_X = \varphi_{F_X}$이다.
   - (iii) $X_1, \dots, X_n$이 독립이고 $f_1, \dots, f_n : \mathbb{R} \to \mathbb{C}$가 유계 연속이면 $f_1(X_1) \cdots f_n(X_n)$의 기댓값은 $\mathbb{E}(f_1(X_1)) \cdots \mathbb{E}(f_n(X_n))$이다.
2. (복소수의 어림) $u$는 실수이고 $z_1, \dots, z_n$과 $w_1, \dots, w_n$은 절댓값이 $1$ 이하인 복소수이다.
   - (i) $|\exp(iu) - 1| \le \min\{2, |u|\}$이다.
   - (ii) $|\exp(iu) - 1 - iu| \le \min\{2|u|,\ u^2/2\}$이다.
   - (iii) $|\exp(iu) - 1 - iu + u^2/2| \le \min\{u^2,\ |u|^3/6\}$이다.
   - (iv) 다음이 성립한다.
     $$
     \begin{aligned}
     &|z_1 \cdots z_n - w_1 \cdots w_n| \\
     &\quad \le \sum_{k=1}^{n} |z_k - w_k|
     \end{aligned}
     $$
3. (특성함수의 기본 성질)
   - (i) $\varphi_F(0) = 1$이고 $|\varphi_F(t)| \le 1$이며 $\varphi_F(-t) = \overline{\varphi_F(t)}$이다.
   - (ii) (고른 연속) 모든 $A > 0$에서
     $$
     \begin{aligned}
     &|\varphi_F(t) - \varphi_F(s)| \\
     &\quad \le A|t - s| \\
     &\quad + 4\bigl(F(-A) + 1 \\
     &\qquad\quad - F(A)\bigr)
     \end{aligned}
     $$
     이다. 따라서 모든 $\varepsilon > 0$에 대하여 $\delta > 0$이 있어 $|t - s| < \delta$이면 $|\varphi_F(t) - \varphi_F(s)| < \varepsilon$이다.
   - (iii) (일차식) $c > 0$이고 $G(x) = F((x - d)/c)$이면 $\varphi_G(t) = \exp(itd)\,\varphi_F(ct)$이다. $a$, $b$가 실수이면 $a \le 0$일 때에도 $\varphi_{aX+b}(t) = \exp(itb)\,\varphi_X(at)$이다.
   - (iv) (독립인 합) $X_1, \dots, X_n$이 독립이면 $\varphi_{X_1 + \dots + X_n}(t) = \varphi_{X_1}(t) \cdots \varphi_{X_n}(t)$이다.
4. (적률과 미분)
   - (i) $\mathbb{E}(|X|) < \infty$이면 $\varphi_X$는 연속미분가능하고 $\varphi_X'(t) = \mathbb{E}(iX\exp(itX))$이다. 특히 $\varphi_X'(0) = i\,\mathbb{E}(X)$이다.
   - (ii) $X$의 분산이 있으면 $\varphi_X'$도 연속미분가능하고 그 도함수의 $t$에서의 값은 $-\mathbb{E}(X^2\exp(itX))$이다.
   - (iii) $X$의 분산이 있다고 하고 $v \ge 0$에서 $\rho_X(v) = \mathbb{E}(\min\{X^2,\ v|X|^3/6\})$으로 둔다. 그러면 $\rho_X(v) \le \mathbb{E}(X^2)$이고 $\rho_X$는 단조증가이며, 모든 $\varepsilon > 0$에 대하여 $\delta > 0$이 있어 $0 \le v < \delta$이면 $\rho_X(v) < \varepsilon$이다. 또
     $$
     \begin{aligned}
     &\Bigl|\varphi_X(t) - 1 - it\,\mathbb{E}(X) \\
     &\qquad + \frac{t^2}{2}\mathbb{E}(X^2)\Bigr| \\
     &\quad \le t^2\rho_X(|t|)
     \end{aligned}
     $$
     이다.
5. (표준정규) $\varphi_\Phi(t) = \exp(-t^2/2)$이다. $\sigma > 0$이고 $G(x) = \Phi(x/\sigma)$이면 $\varphi_G(t) = \exp(-\sigma^2t^2/2)$이다.
6. (먼 곳의 무게) $r > 0$이면
   $$
   \begin{aligned}
   &F\bigl(-\tfrac{2}{r}\bigr) + 1 - F\bigl(\tfrac{2}{r}\bigr) \\
   &\quad \le \frac{1}{r}\int_{-r}^{r} \bigl(1 - \operatorname{Re}\varphi_F(t)\bigr)\,dt
   \end{aligned}
   $$
   이다.
:::

:::english
Let $F$ be a distribution function, $X$ a random variable and $s$, $t$ real. For bounded continuous $f : \mathbb{R} \to \mathbb{C}$ put $I_F(f) = I_F(\operatorname{Re} f) + i\,I_F(\operatorname{Im} f)$. A function $Z : \Omega \to \mathbb{C}$ on a probability space is **integrable** if $\operatorname{Re} Z$ and $\operatorname{Im} Z$ are integrable random variables, and then $\mathbb{E}(Z) = \mathbb{E}(\operatorname{Re} Z) + i\,\mathbb{E}(\operatorname{Im} Z)$. Let $\varphi_F(t)$ be the mean with respect to $F$ of the function with value $\exp(itx) = \cos(tx) + i\sin(tx)$ at $x$; the function $\varphi_F : \mathbb{R} \to \mathbb{C}$ is the **characteristic function** of $F$. The characteristic function of $X$ is $\varphi_X(t) = \mathbb{E}(\exp(itX))$. The letter $\varphi$ always carries a subscript here and differs from the standard normal density $\varphi$ without subscript.

1. (i) For bounded continuous $f, g : \mathbb{R} \to \mathbb{C}$ and complex $c$, $d$, $I_F(cf + dg) = c\,I_F(f) + d\,I_F(g)$ and $|I_F(f)| \le I_F(|f|)$. Likewise $\mathbb{E}(cZ + dW) = c\,\mathbb{E}(Z) + d\,\mathbb{E}(W)$ and $|\mathbb{E}(Z)| \le \mathbb{E}(|Z|)$ for integrable $Z$, $W$. (ii) If $F_X = F$, then $I_F(f) = \mathbb{E}(f(X))$ for all bounded continuous $f : \mathbb{R} \to \mathbb{C}$; in particular $\varphi_X = \varphi_{F_X}$. (iii) If $X_1, \dots, X_n$ are independent and $f_1, \dots, f_n : \mathbb{R} \to \mathbb{C}$ are bounded and continuous, the expectation of $f_1(X_1) \cdots f_n(X_n)$ is $\mathbb{E}(f_1(X_1)) \cdots \mathbb{E}(f_n(X_n))$.
2. Let $u$ be real and let $z_k$, $w_k$ be complex numbers of modulus at most $1$. (i) $|\exp(iu) - 1| \le \min\{2, |u|\}$. (ii) $|\exp(iu) - 1 - iu| \le \min\{2|u|, u^2/2\}$. (iii) $|\exp(iu) - 1 - iu + u^2/2| \le \min\{u^2, |u|^3/6\}$. (iv) $|z_1 \cdots z_n - w_1 \cdots w_n| \le \sum_{k=1}^{n} |z_k - w_k|$.
3. (i) $\varphi_F(0) = 1$, $|\varphi_F(t)| \le 1$ and $\varphi_F(-t) = \overline{\varphi_F(t)}$. (ii) For all $A > 0$, $|\varphi_F(t) - \varphi_F(s)| \le A|t - s| + 4(F(-A) + 1 - F(A))$; hence for every $\varepsilon > 0$ there is $\delta > 0$ such that $|t - s| < \delta$ implies $|\varphi_F(t) - \varphi_F(s)| < \varepsilon$. (iii) If $c > 0$ and $G(x) = F((x - d)/c)$, then $\varphi_G(t) = \exp(itd)\,\varphi_F(ct)$. For real $a$, $b$, also when $a \le 0$, $\varphi_{aX+b}(t) = \exp(itb)\,\varphi_X(at)$. (iv) If $X_1, \dots, X_n$ are independent, then $\varphi_{X_1 + \dots + X_n}(t) = \varphi_{X_1}(t) \cdots \varphi_{X_n}(t)$.
4. (i) If $\mathbb{E}(|X|) < \infty$, then $\varphi_X$ is continuously differentiable with $\varphi_X'(t) = \mathbb{E}(iX\exp(itX))$; in particular $\varphi_X'(0) = i\,\mathbb{E}(X)$. (ii) If $X$ has a variance, then $\varphi_X'$ is continuously differentiable with derivative $-\mathbb{E}(X^2\exp(itX))$ at $t$. (iii) Let $X$ have a variance and put $\rho_X(v) = \mathbb{E}(\min\{X^2, v|X|^3/6\})$ for $v \ge 0$. Then $\rho_X(v) \le \mathbb{E}(X^2)$, $\rho_X$ is increasing, for every $\varepsilon > 0$ there is $\delta > 0$ such that $0 \le v < \delta$ implies $\rho_X(v) < \varepsilon$, and $|\varphi_X(t) - 1 - it\,\mathbb{E}(X) + \frac{t^2}{2}\mathbb{E}(X^2)| \le t^2\rho_X(|t|)$.
5. $\varphi_\Phi(t) = \exp(-t^2/2)$. If $\sigma > 0$ and $G(x) = \Phi(x/\sigma)$, then $\varphi_G(t) = \exp(-\sigma^2t^2/2)$.
6. If $r > 0$, then $F(-2/r) + 1 - F(2/r) \le \frac{1}{r}\int_{-r}^{r} (1 - \operatorname{Re}\varphi_F(t))\,dt$.
:::

## 직관

$t \ne 0$일 때 수직선을 길이 $2\pi/|t|$마다 한 바퀴씩 단위원에 감는다고 합시다. 점 $x$는 단위원의 점 $\exp(itx)$로 갑니다. $F$가 나누어 놓은 무게도 함께 원 위로 옮겨지고, $\varphi_F(t)$는 그 무게중심입니다. 무게가 원 둘레에 골고루 퍼지면 무게중심은 원점 가까이에 있고, 한곳에 몰리면 원 위의 점에 가깝습니다. 감는 빠르기 $t$를 바꾸어 가며 무게중심을 모두 적은 것이 특성함수입니다.

독립인 확률변수를 더하는 일은 분포함수로 쓰면 복잡합니다. 그런데 $\exp(it(x + y)) = \exp(itx)\exp(ity)$이므로 특성함수로 쓰면 곱셈이 됩니다. 값의 절댓값이 늘 $1$이어서, 기댓값이 없는 확률변수에도 특성함수가 있다는 점도 편합니다.

$t$가 작으면 감기가 느려 대부분의 무게가 $1$ 근처에 머뭅니다. 그때의 모습에서 두 가지를 읽습니다. 적률이 있으면 $0$에서의 전개의 계수로 나타나고((4)), $0$ 근처에서 $\varphi_F$가 $1$에 가까우면 먼 곳에 놓인 무게가 작습니다((6)). $0$에서 무게중심이 $1$에서 빨리 멀어진다면 천천히 감았는데도 원을 많이 돌아간 무게가 있다는 뜻이기 때문입니다.

집합의 지시함수를 특성함수라 부르는 책이 있고, 계산 가능성과 게임이론에도 같은 이름이 있지만 모두 다른 함수입니다.

## 증명

:::idea
복소수값의 평균은 실수부와 허수부로 나누어 정했으므로 선형성은 거저 나온다. 절댓값의 부등식은 평균을 실수로 돌려놓는 단위 복소수를 곱해 얻는다. (4)는 (2)의 어림을 $X$에 넣고 평균을 취한 것이다. (6)은 $1 - \cos(tx)$를 $t$에 대하여 먼저 적분한 뒤 평균을 취한다.
:::

:::hint
(2)의 (i)–(iii)은 앞의 것을 적분하면 다음 것이 나온다. $\exp(iu) - 1 - iu = \int_0^u i(\exp(iy) - 1)\,dy$에 (i)의 두 어림을 각각 넣어 보라.
:::

:::hint
(6)에서는 $x \ne 0$이면 $\int_{-r}^{r} \cos(tx)\,dt = 2\sin(rx)/x$이다. $|x| \ge 2/r$이면 $|\sin(rx)/(rx)| \le 1/2$이라는 것을 쓰라.
:::

:::proof
"평균 항목"은 [[distribution-function-and-stieltjes-mean|분포함수와 그에 대한 평균]]이다.

**(1)** (i) 실수 계수의 선형성은 평균 항목의 (3)의 (i)과 [[linearity-of-the-measure-integral|일반 측도의 적분의 선형성]]의 (1), (2)이고, $i$를 곱하는 경우는 정의에서 바로 나온다. 둘을 합치면 복소수 계수에서 성립한다. $I_F(f) \ne 0$이면 $w = \overline{I_F(f)}/|I_F(f)|$로 두자. $|w| = 1$이고 $|I_F(f)| = I_F(wf)$는 실수이므로 $I_F(\operatorname{Re}(wf))$와 같고, $\operatorname{Re}(wf) \le |f|$이므로 $I_F(|f|)$ 이하이다. 기댓값도 같다. $|Z| \le |\operatorname{Re} Z| + |\operatorname{Im} Z|$이므로 $|Z|$는 적분가능하다.

(ii) 실수부와 허수부에 평균 항목의 (5)의 (i)을 쓴다.

(iii) $n$에 대한 귀납법을 쓴다. $n = 1$이면 분명하다. $n$에서 성립한다 하고 $Z = f_1(X_1) \cdots f_n(X_n)$, $W = f_{n+1}(X_{n+1})$이라 하자. $\operatorname{Re} Z$와 $\operatorname{Im} Z$는 $X_1, \dots, X_n$의 유계 연속함수이고 $\operatorname{Re} W$, $\operatorname{Im} W$는 $X_{n+1}$의 유계 연속함수이다. $ZW$의 실수부와 허수부를 풀어 쓴 네 곱에 [[expectation-of-independent-products|독립인 확률변수의 곱의 기댓값]]의 (5)를 쓰면 $\mathbb{E}(ZW) = \mathbb{E}(Z)\,\mathbb{E}(W)$이다.

**(2)** $|\exp(iu)| = 1$이므로([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (5)) $|\exp(iu) - 1| \le 2$이다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $\exp(iy)$의 $y$에 대한 도함수는 $i\exp(iy)$이므로, [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분학의 기본정리]]의 (1)에 의해
$$
\begin{aligned}
&\exp(iu) - 1 \\
&\quad = \int_0^u i\exp(iy)\,dy, \\
&\exp(iu) - 1 - iu \\
&\quad = \int_0^u i\bigl(\exp(iy) - 1\bigr)\,dy, \\
&\exp(iu) - 1 - iu + \tfrac{u^2}{2} \\
&\quad = \int_0^u i\bigl(\exp(iy) - 1 - iy\bigr)\,dy
\end{aligned}
$$
이다. [[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (3)에 의해 적분의 절댓값은 절댓값의 적분 이하이다. 첫 식에서 $|u|$를 얻는다. 둘째 식의 피적분함수에 $2$와 $|y|$를 쓰면 $2|u|$와 $u^2/2$을, 셋째 식에 $2|y|$와 $y^2/2$을 쓰면 $u^2$과 $|u|^3/6$을 얻는다.

(iv) $n = 1$이면 분명하다. $n$에서 성립하면 $z = z_1 \cdots z_n$, $w = w_1 \cdots w_n$의 절댓값이 $1$ 이하이고
$$
\begin{aligned}
&zz_{n+1} - ww_{n+1} \\
&\quad = (z - w)z_{n+1} \\
&\qquad + w(z_{n+1} - w_{n+1})
\end{aligned}
$$
이므로 $n + 1$에서도 성립한다.

**(3)** (i) $\exp(0) = 1$의 평균은 $1$이고, $|\varphi_F(t)| \le I_F(1) = 1$이다. 켤레는 허수부의 부호를 바꾸고 $\sin(-tx) = -\sin(tx)$이다.

(ii) (1)의 (i)에 의해 왼쪽은 $x$에서의 값이
$$
\begin{aligned}
&|\exp(itx) - \exp(isx)| \\
&\quad = |\exp(i(t - s)x) - 1|
\end{aligned}
$$
인 함수의 평균 이하이다. 이 함수는 $0$ 이상 $2$ 이하이고 $|x| \le A$이면 $A|t - s|$ 이하이다. 평균 항목의 (3)의 (ii)에서 $K = 2$, $g = 0$으로 둔다. 둘째 문장은 $A$를 먼저 크게 잡으면 된다.

(iii) 앞의 것은 평균 항목의 (3)의 (iv)이다. 뒤의 것은 $\exp(it(aX + b)) = \exp(itb)\exp(i(at)X)$이다.

(iv) $\exp(it(x_1 + \dots + x_n))$은 $\exp(itx_k)$들의 곱이므로 (1)의 (iii)이다.

**(4)** 먼저 다음을 보인다. $Y \ge 0$이 적분가능하고, $v \ge 0$마다 확률변수 $0 \le Y_v \le Y$가 있어 $v \le v'$이면 $Y_v \le Y_{v'}$이며 모든 $\omega$에서 $(Y_{1/n}(\omega))$이 $0$으로 수렴한다고 하자. 그러면 $v$가 양수 쪽에서 $0$으로 갈 때 $\mathbb{E}(Y_v)$는 $0$으로 수렴한다. 실제로 [[dominated-convergence-theorem-for-integrals|지배 수렴 정리]]의 (1)에 의해 $(\mathbb{E}(Y_{1/n}))$이 $0$으로 수렴하고, $0 \le v \le 1/n$이면 $\mathbb{E}(Y_v) \le \mathbb{E}(Y_{1/n})$이다. 이것을 $(\dagger)$라 한다.

(i) $h \ne 0$이라 하자. $\exp(itX)$를 묶어 내고 (2)의 (ii)에 $u = hX$를 넣으면
$$
\begin{aligned}
&\Bigl|\frac{\varphi_X(t + h) - \varphi_X(t)}{h} \\
&\qquad - \mathbb{E}(iX\exp(itX))\Bigr| \\
&\quad \le \mathbb{E}\bigl(\min\{2|X|,\ |h|X^2/2\}\bigr)
\end{aligned}
$$
이다. $(\dagger)$에 의해 오른쪽은 $h$가 $0$으로 갈 때 $0$으로 수렴하므로 미분계수가 그 값이다. 도함수의 두 점의 값의 차는 (2)의 (i)에 의해 $\mathbb{E}(\min\{2|X|,\ |t - s|X^2\})$ 이하이므로 $(\dagger)$에 의해 도함수는 연속이다.

(ii) $|X| \le 1 + X^2$이므로 (i)을 쓸 수 있다. (i)의 계산에서 모든 식에 $iX$를 곱하면 차의 상한이 $\mathbb{E}(\min\{2X^2,\ |h||X|^3/2\})$이고, 나머지도 같다.

(iii) $\rho_X$의 앞의 두 성질은 분명하고, 셋째는 $Y = X^2$에 쓴 $(\dagger)$이다. 마지막 부등식은 (2)의 (iii)에 $u = tX$를 넣고 평균을 취한 것이다. 이때 $\min\{t^2X^2,\ |t|^3|X|^3/6\} = t^2\min\{X^2,\ |t||X|^3/6\}$이다.

**(5)** 평균 항목의 (5)의 (ii)와 [[standard-normal-density|표준정규 밀도함수]]의 식에 의해
$$
\begin{aligned}
&\varphi_\Phi(t) \\
&\quad = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{\infty} \\
&\qquad\quad \exp\Bigl(-\frac{x^2}{2}\Bigr)\exp(itx)\,dx
\end{aligned}
$$
이다. [[fourier-transform-of-gaussian|가우스 함수의 푸리에 변환]]의 (1)에서 그 글자 $t$를 $1/(2\pi)$로, $\xi$를 $-t/(2\pi)$로 두면 적분은
$$
\begin{aligned}
&\sqrt{2\pi}\,\exp\Bigl(-2\pi^2 \cdot \frac{t^2}{4\pi^2}\Bigr) \\
&\quad = \sqrt{2\pi}\,\exp\Bigl(-\frac{t^2}{2}\Bigr)
\end{aligned}
$$
이다. 둘째 문장은 (3)의 (iii)이다.

**(6)** $y \ne 0$이면 $s_0(y) = \sin y / y$, $s_0(0) = 1$로 두자. $s_0$은 연속이고 $|s_0| \le 1$이며, $|y| \ge 2$이면 $|s_0(y)| \le 1/2$이다. $x \ne 0$이면 $\int_{-r}^{r} \cos(tx)\,dt = 2\sin(rx)/x = 2r\,s_0(rx)$이고 $x = 0$에서도 두 쪽이 $2r$로 같다. 평균 항목의 (3)의 (v)를 $[-r, r]$와 $h(t, x) = 1 - \cos(tx)$에 쓰면
$$
\begin{aligned}
&\frac{1}{r}\int_{-r}^{r} \bigl(1 - \operatorname{Re}\varphi_F(t)\bigr)\,dt \\
&\quad = I_F(H), \\
&H(x) = 2\bigl(1 - s_0(rx)\bigr)
\end{aligned}
$$
이다. $H$는 $0$ 이상인 유계 연속함수이고 $H(0) = 0$이며 $|x| \ge 2/r$이면 $H(x) \ge 1$이다. $\min\{H, 1\}$을 $x \le 0$에서만 남기고 $x \ge 0$에서 $0$으로 바꾼 함수를 $k_1$, 거꾸로 $x \ge 0$에서만 남긴 함수를 $k_2$라 하면 둘은 연속이고 $k_1 + k_2 \le H$이다. 평균 항목의 (4)의 (i)에 의해 $I_F(k_1) \ge F(-2/r)$이다. $1 - k_2$는 $x \ge 2/r$에서 $0$이므로 같은 곳에 의해 $I_F(1 - k_2) \le F(2/r)$, 곧 $I_F(k_2) \ge 1 - F(2/r)$이다. 더하면 된다.
:::

## 예시와 반례

:::example[상수와 공정한 부호]
상수 확률변수 $c$의 특성함수는 $\exp(itc)$입니다. $P(X = 1) = P(X = -1) = 1/2$이면 $\varphi_X(t) = \frac{1}{2}(\exp(it) + \exp(-it)) = \cos t$입니다. $X_1, \dots, X_n$이 모두 이런 확률변수이고 독립이면 합의 특성함수는 $(\cos t)^n$입니다. $\mathbb{E}(X) = 0$, $\mathbb{E}(X^2) = 1$이므로 (4)의 (iii)은 $|\cos t - 1 + t^2/2| \le |t|^3/6$을 줍니다.
:::

:::example[이항분포와 푸아송 분포]
성공 확률이 $p$인 시행 하나의 값 $X$가 $1$ 또는 $0$이면 $\varphi_X(t) = 1 - p + p\exp(it)$입니다. 독립인 $n$번의 합은 (3)의 (iv)에 의해 $(1 - p + p\exp(it))^n$입니다. $P(X = k) = \exp(-\lambda)\lambda^k/k!$($k \ge 0$, $\lambda > 0$)이면, $X$의 값이 $n$ 이하인 부분의 기댓값을 먼저 더하고 지배 수렴 정리로 $n$을 키워
$$
\begin{aligned}
&\varphi_X(t) \\
&\quad = \exp(-\lambda) \sum_{k=0}^{\infty} \frac{(\lambda\exp(it))^k}{k!} \\
&\quad = \exp\bigl(\lambda(\exp(it) - 1)\bigr)
\end{aligned}
$$
를 얻습니다. 둘째 등호는 [[complex-exponential-function|복소 지수함수]]의 급수입니다. 지수에서 $\lambda$가 더해지므로, 독립인 두 푸아송 확률변수의 합의 특성함수는 $\lambda$를 더한 것의 특성함수입니다.
:::

:::counterexample[먼 곳에서 $0$으로 가지 않는 특성함수]
$X$의 값이 모두 정수이면 $\exp(2\pi iX) = 1$이므로 $\varphi_X(t + 2\pi) = \varphi_X(t)$입니다. 따라서 $\varphi_X(2\pi n) = 1$이고, $t$가 커져도 $\varphi_X(t)$는 $0$으로 가지 않습니다. 표준정규의 $\exp(-t^2/2)$과는 다른 모습입니다.
:::

:::counterexample[독립이 아닌데도 합의 특성함수가 곱인 경우]
$X$와 $Y$의 값이 $0, 1, 2$이고 $P(X = j, Y = k)$가 다음 표의 수를 $9$로 나눈 것이라 합시다.

| | $k = 0$ | $k = 1$ | $k = 2$ |
|---|---|---|---|
| $j = 0$ | $1$ | $2$ | $0$ |
| $j = 1$ | $0$ | $1$ | $2$ |
| $j = 2$ | $2$ | $0$ | $1$ |

행의 합과 열의 합이 모두 $3$이므로 $X$와 $Y$는 각각 균등하고, $j + k$가 $0, 1, 2, 3, 4$인 칸의 합은 $1, 2, 3, 2, 1$로 독립일 때와 같습니다. 그래서 $\varphi_{X+Y}(t) = \varphi_X(t)\,\varphi_Y(t)$가 모든 $t$에서 성립합니다. 그러나 $P(X = 0, Y = 2) = 0$이므로 독립이 아닙니다.
:::

## 확인 질문

:::check[$|\varphi_X(t)|^2$도 어떤 확률변수의 특성함수인가?]
$X$와 같은 분포를 갖고 $X$와 독립인 $X'$이 같은 확률공간에 있으면 그렇습니다. (3)에 의해 $X - X'$의 특성함수는 $\varphi_X(t)\,\varphi_X(-t) = \varphi_X(t)\,\overline{\varphi_X(t)} = |\varphi_X(t)|^2$입니다.
:::

:::check[(6)의 오른쪽은 $r$을 작게 하면 $0$으로 가는가?]
그렇습니다. $\varphi_F$가 $0$에서 연속이고 $\varphi_F(0) = 1$이므로 작은 $r$에서는 피적분함수가 $[-r, r]$에서 $\varepsilon$ 이하이고, 오른쪽은 $2\varepsilon$ 이하입니다. 왼쪽은 $2/r$이 커지므로 $0$으로 갑니다.
:::
