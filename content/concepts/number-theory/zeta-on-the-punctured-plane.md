---
title: 제타 함수를 ℂ − {1} 로 넓히기
title_en: The Zeta Function on the Punctured Plane
aliases: [복소평면 위의 제타 함수, 제타 함수의 복소평면으로의 연장, "analytic continuation of the zeta function", "zeta function on the complex plane minus 1"]
kind: theorem
field: number-theory
msc: ["11M06", "30B40"]
level: undergrad
summary: "ℂ − {1} 에서 정칙이고 Re s > 1 에서 급수 Σ n^(−s) 과 같은 함수가 정확히 하나 있다. 그 함수를 완비 제타 함수와 감마함수의 역수로 직접 적고, Re s > 0 에서는 앞에서 넓힌 제타 함수와 같음을 증명한다. 1 은 위수가 1 이고 유수가 1 인 극이고, (s − 1)ζ(s) 는 정함수로 넓혀진다."
requires: [theta-tail-integral, completed-zeta-function, gamma-limit-product, extended-gamma-function, complex-power-of-a-positive-real, definition-of-pi, right-half-plane, regularized-zeta-function, complex-number, complex-field, complex-conjugate, complex-derivative, zero-derivative-on-a-region, pole-and-its-order, residue, zeta-continuation, identity-theorem, isolated-singularity, calculus-of-complex-powers, complex-derivative-rules, annulus, union-of-connected-sets]
proof: full
sources:
  - ref: mathlib4-zeta
    loc: "riemannZeta_eq_completedRiemannZeta₀ (RiemannZeta.lean:157–160), riemannZeta_eq_mul_completedRiemannZeta₀ (162–169), riemannZeta_def_of_ne_zero (153–155), differentiableAt_riemannZeta (137–139), riemannZeta_zero (149–151), riemannZeta_neg_two_mul_nat_add_one (171–173), zeta_eq_tsum_one_div_nat_cpow (204–210), riemannZeta_residue_one (241–243)"
    checked: original
    note: "둘째 정리는 s = 0 을 따로 떼지 않는 식으로 제타 함수를 적는다. 분모에 Γ(s/2 + 1) 을 쓰고 분자에서 1/s 을 없앤 꼴이고, 𝖦(s/2 + 1) = 1/Γ(s/2 + 1) 로 옮기면 이 항목의 h 의 식을 정리한 것과 같다. 그 밖의 것은 차례로 s ≠ 0 에서의 정의식, 1 이 아닌 점에서의 미분가능, ζ(0) = −1/2, 음의 짝수에서의 값이 0 이라는 것, Re s > 1 에서의 급수, s → 1 일 때 (s − 1)ζ(s) 가 1 로 수렴한다는 것이다. 예시 's = 0 을 넣기' 와 's = −2 를 넣기' 의 값이 이 가운데 있다."
  - ref: gelbart-miller-riemann-zeta
    loc: "2.1절 Mellin Transforms of Theta Functions, Theorem 2.1, pp.7–8; 2.3절 Hamburger's Converse Theorem (1921), p.12; 2.4절 The Phragmen-Lindelöf Principle and Convexity Bounds, Lemma 2.1 의 증명, p.13"
    checked: original
    note: "출처는 완비된 함수의 성질로 제타 함수의 연장을 얻는다. 2.3절 끝에서 1/(sΓ(s/2)) 을 곱해 (s − 1)ζ(s) 가 정함수라는 것을 말한다. (4)에 대응한다. (5)의 등식은 Lemma 2.1 의 증명 끝에서 급수가 실수에서 실숫값이라는 것과 반사 원리로 얻는다."
  - ref: perez-marco-riemann-hypothesis
    loc: "2.1절 Meromorphic extension, pp.8–10; 2.2절 Value at negative integers, p.10"
    checked: original
    note: "출처는 다른 길로 넓힌다. 1/(exp(x) − 1) 의 적분을 복소평면의 경로 적분으로 바꾸어 전체로 넓히고, 1 이 유수가 1 인 단순극이라고 결론짓는다(p.10). (3)과 같은 결론이다. 2.2절은 베르누이 수로 ζ(0) = −1/2 과 음의 짝수에서의 값 0 을 구한다. 예시 's = 0 을 넣기', 's = −2 를 넣기' 와 같은 값이다."
  - ref: loeffler-stoll-formalizing-zeta
    loc: "1.1절 Mathematical background, p.44; 5절 Pitfalls: totalizing functions, p.53"
    checked: original
    note: "1.1절은 ℂ − {1} 위의 정칙함수로 Re s > 1 에서 급수의 합과 같은 것이 하나뿐이라는 말로 제타 함수를 정한다. (1)의 (iii)과 같은 내용이다. 5절의 셋째 단계는 π^(s/2)/Γ(s/2) 를 곱해 제타 함수를 정하고 s = 0 에서는 값을 바로잡는다고 적는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
정함수 $\mathsf{W} : \mathbb{C} \to \mathbb{C}$는 [[theta-tail-integral]], 완비 제타 함수 $\Upsilon : \mathbb{C} - \{0, 1\} \to \mathbb{C}$는 [[completed-zeta-function]], 정함수 $\mathsf{G} : \mathbb{C} \to \mathbb{C}$는 [[gamma-limit-product]], $\Gamma(s)$는 [[extended-gamma-function]]의 것이다. 양의 실수의 복소 거듭제곱은 [[complex-power-of-a-positive-real]], 원주율 $\pi$는 [[definition-of-pi]], 오른쪽 반평면 $\mathbb{H}_0$, $\mathbb{H}_1$은 [[right-half-plane]], 함수 $\mathsf{Z} : \mathbb{H}_0 \to \mathbb{C}$는 [[regularized-zeta-function]]의 것이다. $\operatorname{Re}$는 [[complex-number]], 실수인 복소수와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레는 [[complex-conjugate]]의 것이고, 정칙함수와 정함수는 [[complex-derivative]], 영역은 [[zero-derivative-on-a-region]], 극의 위수는 [[pole-and-its-order]], 유수 $\operatorname{Res}$는 [[residue]]의 것이다.

이 항목에서 [[zeta-continuation]]이 정한 함수 $\mathbb{H}_0 - \{1\} \to \mathbb{C}$를 $\zeta_1$로 쓴다. $1 < \operatorname{Re} s$이면 $\zeta_1(s) = \sum_{n=1}^{\infty} n^{-s}$이다([[zeta-continuation]]의 (1)).

**함수 $h$.** $1$이 아닌 복소수 $s$에 대하여
$$
\begin{aligned}
h(s) &= \pi^{s/2}\Bigl(\mathsf{W}(s) - \frac{1}{1 - s}\Bigr)\mathsf{G}\Bigl(\frac{s}{2}\Bigr) \\
&\quad - \frac{\pi^{s/2}}{2}\,\mathsf{G}\Bigl(\frac{s}{2} + 1\Bigr)
\end{aligned}
$$
로 정한 함수를 $h : \mathbb{C} - \{1\} \to \mathbb{C}$라 하자. 다음이 성립한다.

1. (**넓힌 함수와 유일성**)
   - (i) $h$는 정칙함수이다.
   - (ii) $\mathbb{H}_0 - \{1\}$의 모든 $s$에서 $h(s) = \zeta_1(s)$이다.
   - (iii) $\mathbb{C} - \{1\}$은 영역이다. $F : \mathbb{C} - \{1\} \to \mathbb{C}$가 정칙함수이고 $1 < \operatorname{Re} s$인 모든 $s$에서 $F(s) = \sum_{n=1}^{\infty} n^{-s}$이면 $F = h$이다.

**$\mathbb{C} - \{1\}$ 위의 제타 함수.** (1)에 의해 $h$는 앞의 제타 함수를 넓힌 것이고, 그런 정칙함수는 이것뿐이다. 그래서 $1$이 아닌 모든 복소수 $s$에서 $\zeta(s) = h(s)$로 쓰고, 이 함수 $\zeta : \mathbb{C} - \{1\} \to \mathbb{C}$도 **리만 제타 함수**라 한다. 다음이 성립한다. 아래에서 $s$는 $1$이 아닌 복소수이다.

2. (**완비 제타 함수와의 관계**)
   - (i) $s \ne 0$이면
     $$
     \zeta(s) = \pi^{s/2}\,\mathsf{G}\Bigl(\frac{s}{2}\Bigr)\,\Upsilon(s)
     $$
     이다.
   - (ii) $s$가 $0, -2, -4, \dots$ 가운데 어느 것도 아니면 $\Gamma(s/2)$가 정해지고
     $$
     \Upsilon(s) = \pi^{-s/2}\,\Gamma\Bigl(\frac{s}{2}\Bigr)\,\zeta(s)
     $$
     이다.
3. (**극**) $1$은 $\zeta$의 위수가 $1$인 극이고 $\operatorname{Res}(\zeta, 1) = 1$이다.
4. ($s - 1$을 곱한 함수) $s \ne 1$에서의 값이 $(s - 1)\,\zeta(s)$이고 $1$에서의 값이 $1$인 함수 $\mathbb{C} \to \mathbb{C}$는 정함수이다. $\mathbb{H}_0$의 점에서 그 값은 $\mathsf{Z}(s)$와 같다.
5. (켤레와 실수) $\overline{\zeta(s)} = \zeta(\overline{s})$이다. 특히 $s$가 실수인 복소수이면 $\zeta(s)$도 실수인 복소수이다.
:::

:::english
The entire function $\mathsf{W} : \mathbb{C} \to \mathbb{C}$ is that of the entry on the theta integral from $1$, the completed zeta function $\Upsilon : \mathbb{C} - \{0, 1\} \to \mathbb{C}$ that of its own entry, the entire function $\mathsf{G} : \mathbb{C} \to \mathbb{C}$ that of the entry on the limit giving the reciprocal of the gamma function, and $\Gamma(s)$ that of the entry on the extended gamma function. Complex powers of positive real numbers are those of the entry on complex powers of a positive real, $\pi$ that of the entry on pi, the right half-planes $\mathbb{H}_0$ and $\mathbb{H}_1$ those of the entry on right half-planes, and the function $\mathsf{Z} : \mathbb{H}_0 \to \mathbb{C}$ that of its own entry. $\operatorname{Re}$ is that of the entry on complex numbers, complex numbers that are real and the convention for writing real numbers in the place of complex numbers those of the entry on the field of complex numbers, and conjugates those of the entry on the complex conjugate; holomorphic and entire functions are those of the entry on the complex derivative, regions those of the entry on regions and functions with derivative $0$, orders of poles those of the entry on poles and their orders, and the residue $\operatorname{Res}$ that of the entry on residues.

In this entry the function $\mathbb{H}_0 - \{1\} \to \mathbb{C}$ defined in the entry on the continuation of the zeta function is written $\zeta_1$. If $1 < \operatorname{Re} s$, then $\zeta_1(s) = \sum_{n=1}^{\infty} n^{-s}$, by (1) of that entry.

**The function $h$.** Let $h : \mathbb{C} - \{1\} \to \mathbb{C}$ be the function defined for complex numbers $s$ other than $1$ by
$$
\begin{aligned}
h(s) &= \pi^{s/2}\Bigl(\mathsf{W}(s) - \frac{1}{1 - s}\Bigr)\mathsf{G}\Bigl(\frac{s}{2}\Bigr) \\
&\quad - \frac{\pi^{s/2}}{2}\,\mathsf{G}\Bigl(\frac{s}{2} + 1\Bigr) .
\end{aligned}
$$
The following hold.

1. (**The extended function and uniqueness**)
   - (i) $h$ is holomorphic.
   - (ii) $h(s) = \zeta_1(s)$ for every $s$ in $\mathbb{H}_0 - \{1\}$.
   - (iii) $\mathbb{C} - \{1\}$ is a region. If $F : \mathbb{C} - \{1\} \to \mathbb{C}$ is holomorphic and $F(s) = \sum_{n=1}^{\infty} n^{-s}$ for every $s$ with $1 < \operatorname{Re} s$, then $F = h$.

**The zeta function on $\mathbb{C} - \{1\}$.** By (1), $h$ extends the previous zeta function and is the only holomorphic function that does so. We therefore write $\zeta(s) = h(s)$ for every complex number $s$ other than $1$, and this function $\zeta : \mathbb{C} - \{1\} \to \mathbb{C}$ is also called the **Riemann zeta function**. The following hold. Below, $s$ is a complex number other than $1$.

2. (**Relation to the completed zeta function**)
   - (i) If $s \ne 0$, then
     $$
     \zeta(s) = \pi^{s/2}\,\mathsf{G}\Bigl(\frac{s}{2}\Bigr)\,\Upsilon(s) .
     $$
   - (ii) If $s$ is none of $0, -2, -4, \dots$, then $\Gamma(s/2)$ is defined and
     $$
     \Upsilon(s) = \pi^{-s/2}\,\Gamma\Bigl(\frac{s}{2}\Bigr)\,\zeta(s) .
     $$
3. (**The pole**) $1$ is a pole of $\zeta$ of order $1$, and $\operatorname{Res}(\zeta, 1) = 1$.
4. (Multiplying by $s - 1$) The function $\mathbb{C} \to \mathbb{C}$ whose value at $s \ne 1$ is $(s - 1)\,\zeta(s)$ and whose value at $1$ is $1$ is entire. At points of $\mathbb{H}_0$ its value equals $\mathsf{Z}(s)$.
5. (Conjugates and real numbers) $\overline{\zeta(s)} = \zeta(\overline{s})$. In particular, if $s$ is a complex number that is real, so is $\zeta(s)$.
:::

## 직관

$\operatorname{Re} s > 1$에서는 $\Upsilon(s) = \pi^{-s/2}\,\Gamma(s/2)\,\zeta(s)$입니다. 오른쪽의 $\zeta(s)$는 아직 넓혀지지 않았지만 왼쪽의 $\Upsilon$은 이미 $0$과 $1$ 밖의 모든 곳에 있습니다. 그러니 $\zeta$에 대해 풀면 됩니다. 이때 $\Gamma(s/2)$로 나누는 대신 그 역수인 정함수 $\mathsf{G}(s/2)$를 곱합니다. $\mathsf{G}$는 어디에서나 정해지므로 나눗셈의 걱정이 없습니다.

남는 문제는 $s = 0$ 하나입니다. $\Upsilon$에는 $-\frac{1}{s}$이 들어 있습니다. 그런데 $\mathsf{G}(s/2) = \frac{s}{2}\,\mathsf{G}(\frac{s}{2} + 1)$이므로 $\frac{1}{s}\,\mathsf{G}(s/2)$는 $\frac{1}{2}\,\mathsf{G}(\frac{s}{2} + 1)$과 같습니다. 진술의 $h$는 이 약분을 미리 해 둔 식입니다. 그래서 $s = 0$을 바로 넣을 수 있습니다. $s = 1$에서는 $\mathsf{G}(\frac{1}{2})$이 $0$이 아니므로 $\frac{1}{1 - s}$이 그대로 남고, 이것이 제타 함수의 극입니다.

넓힌 함수를 같은 이름으로 불러도 되는 까닭은 유일성에 있습니다. $\mathbb{C} - \{1\}$은 한 덩어리로 이어진 열린집합이라, 그 안의 공집합이 아닌 열린집합에서 같은 두 정칙함수는 전체에서 같습니다. 어떤 다른 방법으로 넓혀도 결과는 이 함수입니다.

## 증명

:::idea
$s \ne 0, 1$에서 $h(s) = \pi^{s/2}\,\mathsf{G}(s/2)\,\Upsilon(s)$라는 것을 먼저 보인다. $\operatorname{Re} s > 1$에서는 $\Gamma(s/2)\,\mathsf{G}(s/2) = 1$이므로 $h$는 급수의 합이다. 나머지는 [[zeta-continuation]]과 [[identity-theorem]]의 유일성이 해 준다.
:::

:::hint
$\mathsf{G}(w) = w\,\mathsf{G}(w + 1)$에 $w = \frac{s}{2}$를 넣어 보라.
:::

:::hint
$\mathbb{C} - \{1\}$이 연결이라는 것은 구멍 뚫린 원판 $\{s : 0 < |s - 1| < R\}$들을 모아서 보인다. $R > 1$이면 모두 점 $2$를 품는다.
:::

:::hint
$1$에서의 극과 유수는 $1$ 가까이에서의 값으로만 정해진다. 거기서는 이미 아는 함수와 같다.
:::

:::proof
**1단계: (1)의 (i).** $\mathbb{C} - \{1\}$은 열린집합이다([[isolated-singularity]]의 (1)). [[calculus-of-complex-powers]]의 (1)에 의해 $\pi^{s/2}$은 $s$의 정함수이고, $\mathsf{W}$와 $\mathsf{G}$는 [[theta-tail-integral]]의 (2)와 [[gamma-limit-product]]의 (3)의 (ii)에 의해 정함수이다. [[complex-derivative-rules]]의 (5)에 의해 $\mathsf{G}(s/2)$와 $\mathsf{G}(s/2 + 1)$은 $s$의 정함수이고, 같은 항목의 (3)의 (iii)에 의해 $\frac{1}{1 - s}$은 $\mathbb{C} - \{1\}$에서 정칙이다. 같은 항목의 (1), (2)에 의해 $h$는 정칙함수이다.

**2단계: 곱의 꼴.** $s$가 $0$도 $1$도 아니라 하자. [[gamma-limit-product]]의 (4)의 (i)에 의해 $\mathsf{G}(\frac{s}{2}) = \frac{s}{2}\,\mathsf{G}(\frac{s}{2} + 1)$이므로 $\frac{1}{2}\,\mathsf{G}(\frac{s}{2} + 1) = \frac{1}{s}\,\mathsf{G}(\frac{s}{2})$이다. 따라서
$$
\begin{aligned}
h(s) &= \pi^{s/2}\,\mathsf{G}\Bigl(\frac{s}{2}\Bigr) \\
&\qquad \cdot \Bigl(\mathsf{W}(s) - \frac{1}{1 - s} - \frac{1}{s}\Bigr) \\
&= \pi^{s/2}\,\mathsf{G}\Bigl(\frac{s}{2}\Bigr)\,\Upsilon(s)
\end{aligned}
$$
이다.

**3단계: (1)의 (ii).** $1 < \operatorname{Re} s$라 하자. $s/2 \in \mathbb{H}_0$이므로 [[extended-gamma-function]]의 (1)의 (i), (ii)에 의해 [[completed-zeta-function]]의 (3)에 나오는 $\Gamma(s/2)$는 $\mathsf{G}(s/2)$와 곱하면 $1$이다. 2단계와 [[completed-zeta-function]]의 (3)에 의해
$$
\begin{aligned}
h(s) &= \pi^{s/2}\,\mathsf{G}\Bigl(\frac{s}{2}\Bigr)\,\pi^{-s/2} \\
&\qquad \cdot \Gamma\Bigl(\frac{s}{2}\Bigr)\sum_{n=1}^{\infty} n^{-s} \\
&= \sum_{n=1}^{\infty} n^{-s}
\end{aligned}
$$
이다. $h$를 $\mathbb{H}_0 - \{1\}$로 제한한 것은 정칙함수이므로([[complex-derivative]]의 (4)의 (i)) [[zeta-continuation]]의 (3)의 (ii)에 의해 $\zeta_1$과 같다.

**4단계: (1)의 (iii).** 실수 $R > 1$에 대하여 $U_R = \{s \in \mathbb{C} : 0 < |s - 1| < R\}$로 두고, 이런 $U_R$ 전체의 집합족을 $\mathcal{C}$라 하자. $U_R$는 [[annulus]]의 원환 영역 $\operatorname{ann}(1; 0, R)$이므로 그 항목의 (2)에 의해 $\mathbb{C}$의 연결 부분집합이고, $|2 - 1| = 1 < R$이므로 $2 \in U_R$이다. $s \ne 1$이면 $R = |s - 1| + 1$은 $1$보다 크고 $s \in U_R$이다. 따라서 $\bigcup \mathcal{C} = \mathbb{C} - \{1\}$이다. [[union-of-connected-sets]]의 (1)에 의해 $\mathbb{C} - \{1\}$은 연결 부분집합이고, 열린집합이므로 영역이다.

$F$가 진술의 가정을 만족하면 3단계에 의해 $\mathbb{H}_1$의 모든 점에서 $F = h$이다. $\mathbb{H}_1$은 공집합이 아닌 열린집합이고([[right-half-plane]]의 (1)) $\mathbb{C} - \{1\}$의 부분집합이므로 [[identity-theorem]]의 (3)에 의해 $F = h$이다.

**5단계: (2).** (i)은 2단계이다. $s$가 $0, -2, -4, \dots$ 가운데 어느 것도 아니면 $s/2$는 $0$ 이하의 정수가 아니므로 $\Gamma(s/2)$가 정해지고, [[extended-gamma-function]]의 (1)의 (ii)에 의해 $\Gamma(s/2)\,\mathsf{G}(s/2) = 1$이다. (i)의 양변에 $\pi^{-s/2}\,\Gamma(s/2)$를 곱하면 (ii)이다.

**6단계: (3)과 (4).** $1$은 $\mathbb{H}_0$의 점이고 $B(1, \frac{1}{2}) \subseteq \mathbb{H}_0$이다([[right-half-plane]]의 (3)). $0 < |s - 1| < \frac{1}{2}$에서 $\zeta(s) = \zeta_1(s)$이다. [[zeta-continuation]]의 (2)에 의해 $1$은 $\zeta_1$의 위수가 $1$인 극이고 유수는 $1$이다. [[pole-and-its-order]]의 (6)과 [[residue]]의 (2)의 (ii)에 의해 $\zeta$에서도 그렇다.

(4)의 함수를 $D$라 하자. $\mathbb{C} - \{1\}$에서 $D(s) = (s - 1)\,\zeta(s)$이므로 $D$의 이 집합으로의 제한은 정칙함수이다. $\mathbb{H}_0 - \{1\}$에서 $(s - 1)\,\zeta_1(s) = \mathsf{Z}(s)$이고([[zeta-continuation]]의 정의) $\mathsf{Z}(1) = 1$이므로([[regularized-zeta-function]]의 (2)) $\mathbb{H}_0$에서 $D = \mathsf{Z}$이고, $D$의 $\mathbb{H}_0$으로의 제한도 정칙함수이다([[regularized-zeta-function]]의 (1)). $\mathbb{C} = (\mathbb{C} - \{1\}) \cup \mathbb{H}_0$이므로 [[complex-derivative]]의 (4)의 (ii)에 의해 $D$는 정함수이다.

**7단계: (5).** $\overline{s} \ne 1$이다. [[complex-power-of-a-positive-real]]의 (5)에 의해 $\overline{\pi^{s/2}} = \pi^{\overline{s}/2}$이고, [[theta-tail-integral]]의 (4)와 [[gamma-limit-product]]의 (5)에 의해 $\mathsf{W}$와 $\mathsf{G}$도 켤레를 안으로 넣을 수 있다. [[complex-conjugate]]의 (2)에 의해 $\overline{h(s)} = h(\overline{s})$이다. $s$가 실수인 복소수이면 $\overline{s} = s$이므로 [[complex-conjugate]]의 (4)에 의해 $\zeta(s)$는 실수인 복소수이다.
:::

## 예시와 반례

:::example[s = 0 을 넣기]
$\mathsf{G}(0) = 0$이고 $\mathsf{G}(1) = 1$이므로([[gamma-limit-product]]의 (6)) $h$의 식에 $s = 0$을 넣으면 앞의 항은 사라집니다.
$$
\begin{aligned}
\zeta(0) &= \pi^0\,\bigl(\mathsf{W}(0) - 1\bigr) \cdot 0 - \frac{\pi^0}{2} \cdot 1 \\
&= -\frac{1}{2}
\end{aligned}
$$
입니다. $\mathsf{W}(0)$의 값을 알 필요가 없습니다.
:::

:::example[s = −2 를 넣기]
$s = -2$이면 $\frac{s}{2} = -1$이고 $\frac{s}{2} + 1 = 0$입니다. [[gamma-limit-product]]의 (6)의 (i)에 의해 $\mathsf{G}(-1) = \mathsf{G}(0) = 0$이므로 $\zeta(-2) = 0$입니다. 이 점에서는 $\Gamma(s/2)$가 정해지지 않아 (2)의 (ii)를 쓸 수 없지만, (2)의 (i)은 그대로 쓸 수 있습니다.
:::

:::counterexample[급수로 읽을 수 없는 값]
$\zeta(0) = -\frac{1}{2}$을 $\sum n^{0} = 1 + 1 + 1 + \cdots$의 합이라고 읽을 수는 없습니다. 그 급수의 부분합은 $1, 2, 3, \dots$이라 발산합니다. $\zeta(s)$가 급수 $\sum n^{-s}$의 합이라는 것은 $\operatorname{Re} s > 1$에서만 말한 것입니다.
:::

:::counterexample[떨어진 두 조각 위의 연장]
(1)의 (iii)에는 $\mathbb{C} - \{1\}$이 연결이라는 것이 쓰입니다. $\mathbb{H}_1$과 $\{s : \operatorname{Re} s < 0\}$의 합집합은 떨어진 두 조각입니다. 그 위에서는 왼쪽 조각에서 값을 모두 $0$으로 정하든 모두 $1$로 정하든 $\mathbb{H}_1$에서 급수의 합과 같은 정칙함수가 됩니다. 그래서 급수가 왼쪽의 값을 정해 주지 못합니다.
:::

## 확인 질문

:::check[왜 처음부터 (2)의 (i)로 정하지 않나요?]
$\zeta(s) = \pi^{s/2}\,\mathsf{G}(s/2)\,\Upsilon(s)$를 정의로 삼으면 무엇이 빠지나요?

**답.** $s = 0$이 빠집니다. $\Upsilon$은 $0$에서 정해지지 않기 때문입니다. $\mathsf{G}(s/2)$가 $0$에서 $0$이 되어 $\frac{1}{s}$과 상쇄되지만, 식 그대로는 $0$을 넣을 수 없습니다. $h$의 식은 상쇄를 마친 꼴입니다.
:::

:::check[1 에서는 왜 상쇄되지 않나요?]
$\Upsilon$의 식에는 $\frac{1}{s}$과 $\frac{1}{1 - s}$이 나란히 있습니다. 그런데 $\zeta$의 극은 $1$ 하나뿐입니다. 까닭은 무엇인가요?

**답.** 곱하는 함수 $\pi^{s/2}\,\mathsf{G}(s/2)$가 $s = 0$에서는 $0$이고 $s = 1$에서는 $\pi^{1/2}\,\mathsf{G}(\frac{1}{2})$이기 때문입니다. $\Gamma(\frac{1}{2}) = \sqrt{\pi}$이므로 뒤의 값은 $\sqrt{\pi} \cdot \frac{1}{\sqrt{\pi}} = 1$입니다. 그래서 $1$ 가까이에서 $\zeta(s)$는 $-\frac{1}{1 - s} = \frac{1}{s - 1}$처럼 커지고, 유수가 $1$이라는 (3)과 맞습니다.
:::

:::check[실수에서의 값]
$\zeta(-\frac{1}{2})$이 실수인 복소수라는 것을 계산 없이 말할 수 있나요?

**답.** 네. (5)에 의해 $s$가 실수인 복소수이면 $\zeta(s)$도 실수인 복소수입니다. $-\frac{1}{2}$에서는 급수로 확인할 수 없지만, $h$를 이루는 함수들이 모두 켤레와 자리를 바꿀 수 있다는 것으로 충분합니다.
:::
