---
title: 이상적분
title_en: Improper Integral
aliases: [국소 적분가능, 이상적분의 수렴, 이상적분의 발산, 구간의 끝에서의 수렴, 무한대로 발산하는 이상적분, improper integral, locally integrable]
kind: definition
field: real-analysis
msc: ["26A42"]
level: undergrad
summary: 구간 위의 함수가 그 안의 모든 닫힌구간에서 적분가능하면 국소 적분가능하다고 하고, 최댓값이 없는 구간 위의 함수가 오른쪽 끝에서 수렴한다는 것을 그 구간의 한 점 r 로 정한다. [a, b) 나 [a, ∞) 위의 국소 적분가능한 함수는 a 부터 x 까지의 적분이 오른쪽 끝에서 수렴할 때 이상적분이 수렴한다고 하고 그 극한을 값으로 삼으며, 왼쪽 끝도 같이 정한다. 끝에서의 수렴이 한쪽 극한이나 무한대에서의 극한과 같다는 것, 국소 적분가능이 미적분의 기본정리의 가정과 같다는 것, 시작점을 옮겨도 수렴이 바뀌지 않는다는 것을 증명한다. 끝에서 무한대로 발산한다는 것과 이상적분이 무한대로 발산한다는 것도 정하고, 무한대로 발산하는 함수의 극한의 자리와 맞물리게 한다.
requires: [set, subset, quantifiers, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, upper-bound-and-supremum, interval, unbounded-interval-notation, real-valued-function, power-of-a-real-number, cluster-point, one-sided-limit, limit-at-infinity, function-diverges-to-infinity, continuous-function, derivative, derivative-rules, derivative-and-monotonicity, riemann-integral, oriented-integral, continuous-implies-integrable, monotone-implies-integrable, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form]
sources:
  - ref: lebl-basic-analysis
    loc: 5.5절 첫 문단, Definition 5.5.1 과 그 뒤 문단 (p.214); Proposition 5.5.2 (p.214–215); Proposition 5.5.4 뒤 문단과 그 증명 (p.215); Definition 5.5.8 (p.218); Proposition 5.5.10 (p.219)
    checked: original
    note: "출처의 Definition 5.5.1(p.214)은 f : [a, b) → ℝ 가 (유계일 필요 없이) 모든 c < b 에서 [a, c] 에서 리만 적분가능할 때 ∫_a^b f := lim_{c→b−} ∫_a^c f 로, f : [a, ∞) → ℝ 가 모든 [a, c] 에서 적분가능할 때 ∫_a^∞ f := lim_{c→∞} ∫_a^c f 로 정하고, 극한이 있으면 이상적분이 수렴한다(converges), 없으면 발산한다(diverges)고 하며, 왼쪽 끝의 정의는 독자에게 맡긴다. 이 항목은 출처가 맡긴 왼쪽 끝의 정의를 쓰고, 극한을 1단원의 기호 대신 구간의 한 점 r 로 쓰는 '오른쪽 끝에서 수렴한다'로 정한 뒤 (2)와 (4)에서 출처의 lim_{c→b−}, lim_{c→∞} 꼴과 같음을 증명한다. 출처의 가정 '모든 c < b 에서 [a, c] 에서 적분가능'은 이 항목의 (1)의 (iv)에 의해 국소 적분가능과 같다. '국소 적분가능'(locally integrable)이라는 말은 이 출처에 나오지 않는다(책 전체에서 검색어 'locally integrable', 'local integr' 는 0건이고, 'locally' 는 3.4절 연습문제의 'locally Lipschitz' 와 미분의 설명 문장에서만 5건). 출처는 Definition 5.5.8 의 둘째 문단(ℝ 판 정의, p.218)과 Proposition 5.5.10(p.219)에서 같은 조건을 'integrable on all (every) bounded intervals [a, b]' 로 적는다. 출처는 이상적분이 무한대로 발산한다는 것을 Proposition 5.5.4 뒤 문단과 그 증명(p.215, '∫_a^∞ f diverges to infinity')에서 정의 없이 쓰고, 이 항목은 그것을 (6) 앞의 정의 문단으로 정하고 (6)에서 무한대로 발산하는 함수의 극한의 자리와 맞물린다. 출처는 Definition 5.5.1 뒤 문단(p.214)에서 끝점 b 가 유한하고 f 가 유계이면 Lemma 5.2.8 에 의해 새로 정의한 것이 없다고 적는다. 예시 '제곱의 역수의 무한대까지의 이상적분'은 출처 Proposition 5.5.2(p.214–215, ∫_1^∞ x^{−p} 는 p > 1 이면 1/(p − 1) 로 수렴)에서 p = 2 인 경우이고, 출처도 그 증명에서 미적분의 기본정리로 ∫_1^b x^{−p} 를 구해 b 를 보낸다. 확인 질문 '−1 이하인 실수에서 1/x² 로 정한 함수의 이상적분은 수렴하는가? 수렴하면 값은 무엇인가?'는 같은 함수를 왼쪽 끝이 −∞ 인 구간에 둔 것이다."
  - ref: trench-real-analysis
    loc: "3.4 Improper Integrals, 첫 문단과 locally integrable 의 정의, trench_real_analysis.tex:11019–11054; Definition 3.4.1 과 그 뒤 문단, tex:11056–11100; Definition 3.4.2, tex:11102–11111; Example 3.4.3, tex:11201–11227; Example 3.4.7, tex:11265–11282; 연습문제 3.4.7, tex:12031–12040"
    checked: original
    note: "출처는 3.4절 첫머리(tex:11040–11054)에서 f 가 구간 I 의 모든 유한 닫힌 부분구간에서 적분가능할 때 I 에서 locally integrable 이라 하고, 이 항목의 '국소 적분가능'은 그 정의를 옮긴 것이다(이 사이트는 c < d 인 [c, d] 만 닫힌구간으로 부른다). 출처의 Definition 3.4.1(tex:11056–11065)은 [a, b) 에서 국소 적분가능한 f 에 대하여 ∫_a^b f(x) dx = lim_{c→b−} ∫_a^c f(x) dx 로 정하고 '∞− = ∞' 이라는 약속으로 b = ∞ 를 함께 다루며, Definition 3.4.2(tex:11102–11111)는 (a, b] 위의 것을 lim_{c→a+} ∫_c^b 로 정하고 '−∞+ = −∞' 로 a = −∞ 를 다룬다. 출처는 그 뒤 문단(tex:11067–11099)에서 극한이 있으면 수렴한다고 하고 f 가 [a, b) 에서 integrable 이라고도 하며, 극한이 ±∞ 이면 ∫_a^b f(x) dx = ±∞ 로 쓴다. 이 항목은 ∞ 와 −∞ 를 실수에 덧붙이지 않고, '오른쪽 끝에서 수렴한다'를 구간의 한 점 r 로 정해 b 가 실수일 때와 ∞ 일 때를 한 문장으로 다룬다. 이 r 꼴은 출처 연습문제 3.4.7(tex:12031–12040)의 코시 판정이 쓰는 꼴('r ∈ (a, b) 가 있어 r ≤ x₁, x₂ < b 이면')과 같다. 이 항목은 '∫ = ∞' 같은 기호를 쓰지 않는다. 예시 '제곱의 역수의 무한대까지의 이상적분'은 출처 Example 3.4.3(tex:11201–11227, [1, ∞) 위의 x^{−p})에서 p = 2 인 경우와 같다. 반례 '값이 1 인 상수함수의 이상적분'은 출처 Example 3.4.7(tex:11265–11282)이 ∫_0^∞ x dx 가 발산한다고 적는 것과 같은 발상이다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). '끝에서 수렴한다'를 r 꼴로 정의해 실수 끝과 무한 끝을 한 문장으로 다뤘고, 치환에 열린구간 판을 더했다"
added: 2026-11-29
---

:::statement
구간과 유계인 구간의 기호는 [[interval]]의 것이고, $[a, \infty)$, $(a, \infty)$, $(-\infty, b]$, $(-\infty, b)$는 [[unbounded-interval-notation|유계가 아닌 구간의 기호]]의 것이다. 리만 적분가능과 "$[c, d]$에서 적분가능"은 [[riemann-integral]]의 것이고(그 항목의 (4)), 방향 있는 적분 $\int_\alpha^\beta f$와 "$\alpha$와 $\beta$ 사이에서 적분가능"은 [[oriented-integral]]의 것이며, 밑점과 $F(x) = \int_p^x f$는 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 것이다. 최댓값, 최솟값, 상계, 하계, 위로·아래로 유계는 [[upper-bound-and-supremum]]의 것이고, 집합 $A_{<c}$, $A_{>c}$, 한쪽에서 수렴한다는 것과 기호 $\lim_{x \to c^-}$, $\lim_{x \to c^+}$는 [[one-sided-limit|한쪽 극한]]의 것이며, $\infty$와 $-\infty$에서의 수렴과 기호 $\lim_{x \to \infty}$, $\lim_{x \to -\infty}$는 [[limit-at-infinity|무한대에서의 극한]]의 것이다. 실함수와 제한은 [[real-valued-function]]의 것이고, 연속은 [[continuous-function]]의 것이며, 단조는 [[monotone-implies-integrable]]의 것이고, 절댓값과 $\max\{p, q\}$, $\min\{p, q\}$는 [[absolute-value]]의 것이다.

**국소 적분가능.** $I$를 구간, $f : I \to \mathbb{R}$를 $I$ 위의 실함수라 하자. $f$가 $I$에서 **국소 적분가능하다**(locally integrable on $I$)는 것은 정확히, $c < d$인 $I$의 모든 원소 $c$, $d$에서 $f$가 $[c, d]$에서 적분가능할 때이다. 여기서 [[interval]]의 (4)에 의해 $[c, d] \subseteq I$이므로 "$[c, d]$에서 적분가능"은 [[riemann-integral]]의 (4)의 뜻이다.

**구간의 끝에서 수렴한다.** $J$를 최댓값을 갖지 않는 구간, $\varphi : J \to \mathbb{R}$를 실함수, $L$을 실수라 하자. $\varphi$가 **$J$의 오른쪽 끝에서 $L$로 수렴한다**(converges to $L$ at the right end of $J$)는 것은 정확히, 모든 양의 실수 $\varepsilon$에 대하여 $J$의 원소 $r$가 있어 $r \le x$인 $J$의 모든 원소 $x$에서 $|\varphi(x) - L| < \varepsilon$일 때이다. 한정 기호로 쓰면
$$
\begin{aligned}
&\forall \varepsilon \in \mathbb{R},\ \Bigl(\varepsilon > 0 \Rightarrow \exists r \in J,\ \forall x \in J, \\
&\qquad \bigl(r \le x \Rightarrow |\varphi(x) - L| < \varepsilon\bigr)\Bigr)
\end{aligned}
$$
가 참일 때이다. $r$는 $\varepsilon$마다 따로 골라도 된다. $J$를 최솟값을 갖지 않는 구간이라 하면, $\varphi$가 **$J$의 왼쪽 끝에서 $L$로 수렴한다**는 것은 정확히, 모든 양의 실수 $\varepsilon$에 대하여 $J$의 원소 $r$가 있어 $x \le r$인 $J$의 모든 원소 $x$에서 $|\varphi(x) - L| < \varepsilon$일 때이다. $\varphi$가 $J$의 오른쪽(왼쪽) 끝에서 **수렴한다**는 것은 정확히 어떤 실수로 수렴할 때이다. 최댓값이 있는 구간에서는 오른쪽 끝에 대하여, 최솟값이 있는 구간에서는 왼쪽 끝에 대하여 이 말들을 쓰지 않는다. 아래 (2)의 (iii)과 (iv)에 의해 수렴하는 실수는 하나뿐이다.

**끝 가까이에서, 끝에서 무한대로 발산한다.** $J$를 최댓값을 갖지 않는 구간이라 하자. $J$의 원소 $x$에 관한 열린 문장 $P(x)$가 **$J$의 오른쪽 끝 가까이에서 성립한다**는 것은 정확히, $J$의 원소 $r$가 있어 $r \le x$인 $J$의 모든 원소 $x$에서 $P(x)$가 참일 때이다. 이 말로 쓰면 $\varphi$가 $J$의 오른쪽 끝에서 $L$로 수렴하는 것은 정확히 모든 양의 실수 $\varepsilon$에 대하여 "$|\varphi(x) - L| < \varepsilon$"이 $J$의 오른쪽 끝 가까이에서 성립할 때이다. $\varphi : J \to \mathbb{R}$가 **$J$의 오른쪽 끝에서 $\infty$로 발산한다**는 것은 정확히, 모든 실수 $M$에 대하여 "$M < \varphi(x)$"가 $J$의 오른쪽 끝 가까이에서 성립할 때이고, **$-\infty$로 발산한다**는 것은 정확히 모든 실수 $M$에 대하여 "$\varphi(x) < M$"이 그럴 때이다. $J$가 최솟값을 갖지 않는 구간이면 "$r \le x$"를 "$x \le r$"로 바꾸어 **$J$의 왼쪽 끝 가까이에서 성립한다**와 왼쪽 끝에서 $\infty$, $-\infty$로 발산한다는 것을 같은 꼴로 정한다. 여기서 $\infty$, $-\infty$는 이 말의 일부이다.

**이상적분.** $J$가 $[a, b)$($a < b$인 실수 $a$, $b$)이거나 $[a, \infty)$($a$는 실수)이고 $f : J \to \mathbb{R}$가 $J$에서 국소 적분가능하다고 하자. (2)의 (i), (ii)에 의해 $J$는 최댓값을 갖지 않는 구간이고, (1)의 (i)에 의해 $f$는 $J$의 어느 두 점 사이에서도 적분가능하므로 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 밑점 $a$인 함수
$$
F(x) = \int_a^x f \qquad (x \in J)
$$
가 있다. $f$의 **이상적분**(improper integral)이 **수렴한다**(converges)는 것은 정확히 $F$가 $J$의 오른쪽 끝에서 수렴할 때이고, 그때 그 극한을 $f$의 이상적분의 값이라 하며 $J = [a, b)$이면
$$
\int_a^b f,
$$
$J = [a, \infty)$이면 $\int_a^\infty f$로 쓴다. $f$의 이상적분이 수렴하지 않으면 **발산한다**(diverges)고 한다. 적분 변수를 써서 $\int_a^b f(x)\,dx$, $\int_a^\infty f(x)\,dx$로도 쓰고, 이 글자의 약속은 [[riemann-integral]]의 적분 변수의 약속과 같다.

왼쪽 끝도 같이 정한다. $J$가 $(a, b]$($a < b$)이거나 $(-\infty, b]$이고 $f : J \to \mathbb{R}$가 $J$에서 국소 적분가능하면, (2)의 (iv)에 의해 $J$는 최솟값을 갖지 않는 구간이고 (1)의 (i)에 의해 $G(x) = \int_x^b f$로 정한 함수 $G : J \to \mathbb{R}$가 있다. $f$의 이상적분이 수렴한다는 것은 정확히 $G$가 $J$의 왼쪽 끝에서 수렴할 때이고, 그 극한을 $J = (a, b]$이면 $\int_a^b f$로, $J = (-\infty, b]$이면 $\int_{-\infty}^b f$로 쓴다. 수렴하지 않으면 발산한다고 한다. 국소 적분가능하지 않은 함수에는 "이상적분이 수렴한다", "발산한다"는 말을 쓰지 않는다.

**이상적분이 무한대로 발산한다.** 위의 오른쪽 끝의 경우에 $F$가 $J$의 오른쪽 끝에서 $\infty$($-\infty$)로 발산하면 $f$의 **이상적분이 $\infty$($-\infty$)로 발산한다**고 하고, 왼쪽 끝의 경우에는 $G$가 $J$의 왼쪽 끝에서 $\infty$($-\infty$)로 발산할 때 그렇게 말한다. 아래 (6)의 (iv)에 의해 이때 이상적분은 발산한다. 이때 $\int_a^b f = \infty$ 같은 식은 쓰지 않는다.

**기호의 약속.** $f : [a, b) \to \mathbb{R}$이면 $b$는 정의역의 원소가 아니므로 $[a, b]$는 정의역에 들지 않고, [[riemann-integral]]의 (4)와 [[oriented-integral]]은 이 $f$에 기호 $\int_a^b f$의 뜻을 주지 않는다. 그래서 위의 $\int_a^b f$는 그 기호들과 부딪치지 않는다. $f : (a, b] \to \mathbb{R}$의 $\int_a^b f$도 같다. 기호 $\int_a^\infty f$, $\int_{-\infty}^b f$의 $\infty$와 $-\infty$는 실수가 아니라 기호의 일부이다. 이 기호들은 이상적분이 수렴할 때에만 쓰고, 그때 실수 하나를 가리킨다. 더 큰 정의역의 약속으로 기호를 $h$에 쓸 때, "$h$의 이상적분이 $\infty$로 발산한다"도 같은 제한의 것을 뜻한다.

**더 큰 정의역.** $D \subseteq \mathbb{R}$이고 $h : D \to \mathbb{R}$라 하자. $[a, b) \subseteq D$이고 $b \notin D$이며 $h|_{[a, b)}$가 $[a, b)$에서 국소 적분가능하면, "$h$의 이상적분 $\int_a^b h$"는 $h|_{[a, b)}$의 이상적분과 그 값을 뜻한다. 같은 꼴로 $[a, \infty) \subseteq D$이면 $\int_a^\infty h$는 $h|_{[a, \infty)}$의 것을, $(a, b] \subseteq D$이고 $a \notin D$이면 $\int_a^b h$는 $h|_{(a, b]}$의 것을, $(-\infty, b] \subseteq D$이면 $\int_{-\infty}^b h$는 $h|_{(-\infty, b]}$의 것을 뜻한다. $D$가 위의 $J$ 자신이면 $h|_J = h$이므로 앞의 정의와 같다. $b \in D$이고 $[a, b] \subseteq D$이면 $\int_a^b h$는 이 약속의 것이 아니라 [[riemann-integral]]의 (4)의 뜻 그대로이다.

다음이 성립한다.

1. (국소 적분가능) $I$를 구간, $f : I \to \mathbb{R}$라 하자.
   - (i) (기본정리의 가정과 같다) $f$가 $I$에서 국소 적분가능한 것은 정확히 $f$가 $I$의 어느 두 점 사이에서도 적분가능할 때이다. 곧 국소 적분가능은 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 가정과 같다.
   - (ii) (제한) $f$가 $I$에서 국소 적분가능하고 $I'$이 $I$의 부분집합인 구간이면, $f|_{I'}$은 $I'$에서 국소 적분가능하다.
   - (iii) (예) $f$가 연속함수이거나 단조함수이면 $f$는 $I$에서 국소 적분가능하다. $a < b$이고 $f : [a, b] \to \mathbb{R}$가 리만 적분가능하면 $f$는 $[a, b]$에서 국소 적분가능하다.
   - (iv) (한 끝에서 시작하는 닫힌구간만 보기) $a$가 $I$의 최솟값이면, $f$가 $I$에서 국소 적분가능한 것은 정확히 $a < c$인 $I$의 모든 원소 $c$에서 $f$가 $[a, c]$에서 적분가능할 때이다. $b$가 $I$의 최댓값이면, $f$가 $I$에서 국소 적분가능한 것은 정확히 $c < b$인 $I$의 모든 원소 $c$에서 $f$가 $[c, b]$에서 적분가능할 때이다.
2. (끝에서의 수렴과 한쪽 극한·무한대에서의 극한) $\varphi$는 아래의 각 $J$ 위의 실함수이고 $L$은 실수이다. $a < b$인 실수 $a$, $b$에 대하여:
   - (i) $J$가 $[a, b)$, $(a, b)$, $(-\infty, b)$ 가운데 하나이면, $J$는 최댓값을 갖지 않고, $J$의 모든 원소는 $b$보다 작으며(곧 $J_{<b} = J$), $b$는 $J_{<b}$의 집적점이다. $\varphi$가 $J$의 오른쪽 끝에서 $L$로 수렴하는 것은 정확히 $\varphi$가 $b$에서 왼쪽에서 $L$로 수렴할 때이다.
   - (ii) $J$가 $[a, \infty)$, $(a, \infty)$, $\mathbb{R}$ 가운데 하나이면, $J$는 최댓값을 갖지 않고 위로 유계가 아니다. $\varphi$가 $J$의 오른쪽 끝에서 $L$로 수렴하는 것은 정확히 $\varphi$가 $\infty$에서 $L$로 수렴할 때이다.
   - (iii) (유일성) $J$가 최댓값을 갖지 않는 구간이고 $\varphi$가 $J$의 오른쪽 끝에서 $L$로 수렴하며 실수 $L'$으로도 수렴하면 $L = L'$이다.
   - (iv) (왼쪽 끝) $J$가 $(a, b]$, $(a, b)$, $(a, \infty)$ 가운데 하나이면, $J$는 최솟값을 갖지 않고, $J$의 모든 원소는 $a$보다 크며(곧 $J_{>a} = J$), $a$는 $J_{>a}$의 집적점이고, $\varphi$가 $J$의 왼쪽 끝에서 $L$로 수렴하는 것은 정확히 $\varphi$가 $a$에서 오른쪽에서 $L$로 수렴할 때이다. $J$가 $(-\infty, b]$, $(-\infty, b)$, $\mathbb{R}$ 가운데 하나이면, $J$는 최솟값을 갖지 않고 아래로 유계가 아니며, $\varphi$가 $J$의 왼쪽 끝에서 $L$로 수렴하는 것은 정확히 $\varphi$가 $-\infty$에서 $L$로 수렴할 때이다. $J$가 최솟값을 갖지 않는 구간이고 $\varphi$가 $J$의 왼쪽 끝에서 $L$로 수렴하며 실수 $L'$으로도 수렴하면 $L = L'$이다.
3. (더 큰 $r$와 꼬리) $J$를 최댓값을 갖지 않는 구간, $\varphi : J \to \mathbb{R}$, $L$을 실수라 하자.
   - (i) (더 큰 $r$) 양의 실수 $\varepsilon$과 $r \in J$가 "$r \le x$인 $J$의 모든 원소 $x$에서 $|\varphi(x) - L| < \varepsilon$"을 만족하고 $r' \in J$, $r \le r'$이면 $r'$도 그렇다.
   - (ii) (꼬리) $c \in J$이고 $J' = \{x \in J : c \le x\}$라 하자. 그러면 $J'$은 최댓값을 갖지 않는 구간이고 $c$는 $J'$의 최솟값이다. $\varphi$가 $J$의 오른쪽 끝에서 $L$로 수렴하는 것은 정확히 $\varphi|_{J'}$이 $J'$의 오른쪽 끝에서 $L$로 수렴할 때이다.
   - (iii) (왼쪽 끝) $J$가 최솟값을 갖지 않는 구간이면, (i)에서 "$r \le x$", "$r \le r'$"을 "$x \le r$", "$r' \le r$"로 바꾼 것이 왼쪽 끝에 대하여 성립하고, $c \in J$에 대하여 $J'' = \{x \in J : x \le c\}$는 최솟값을 갖지 않는 구간이며 $c$는 그 최댓값이고, $\varphi$가 $J$의 왼쪽 끝에서 $L$로 수렴하는 것은 정확히 $\varphi|_{J''}$이 $J''$의 왼쪽 끝에서 $L$로 수렴할 때이다.
4. (극한의 기호로 쓰기) $f$가 $J$에서 국소 적분가능하다고 하자. $J = [a, b)$이면 $f$의 이상적분이 수렴하는 것은 정확히 $x$에서의 값이 $\int_a^x f$인 함수가 $b$에서 왼쪽에서 수렴할 때이고, 이때
   $$
   \int_a^b f = \lim_{x \to b^-} \int_a^x f
   $$
   이다. 같은 꼴로 $J = [a, \infty)$이면 $\int_a^\infty f = \lim_{x \to \infty} \int_a^x f$이고, $J = (a, b]$이면 $\int_a^b f = \lim_{x \to a^+} \int_x^b f$이며, $J = (-\infty, b]$이면 $\int_{-\infty}^b f = \lim_{x \to -\infty} \int_x^b f$이다. 각 등식은 어느 한쪽이 있으면 다른 쪽도 있다는 뜻을 함께 담는다.
5. (시작점 옮기기) $J$가 $[a, b)$이거나 $[a, \infty)$이고 $f : J \to \mathbb{R}$가 $J$에서 국소 적분가능하며 $c \in J$라 하자. $J' = \{x \in J : c \le x\}$는 $J = [a, b)$이면 $[c, b)$, $J = [a, \infty)$이면 $[c, \infty)$이고, $f|_{J'}$은 $J'$에서 국소 적분가능하다. $f$의 이상적분이 수렴하는 것은 정확히 $\int_c^b f$(또는 $\int_c^\infty f$)가 수렴할 때이고, 이때
   $$
   \int_a^b f = \int_a^c f + \int_c^b f
   $$
   이다($J = [a, \infty)$이면 $b$ 자리에 $\infty$). 오른쪽의 $\int_a^c f$는 방향 있는 적분이다. 왼쪽 끝도 같다: $J$가 $(a, b]$이거나 $(-\infty, b]$이고 $c \in J$이면 $\{x \in J : x \le c\}$는 $(a, c]$ 또는 $(-\infty, c]$이며, $f$의 이상적분이 수렴하는 것은 정확히 $\int_a^c f$(또는 $\int_{-\infty}^c f$)가 수렴할 때이고, 이때 $\int_a^b f = \int_a^c f + \int_c^b f$이다($a$ 자리에 $-\infty$가 올 수 있고, 오른쪽의 $\int_c^b f$는 방향 있는 적분이다).
6. (끝 가까이와 극한의 자리) $a < b$인 실수 $a$, $b$에 대하여, 극한의 자리와 "자리 가까이에서 성립한다", 자리에서 $\infty$, $-\infty$로 발산한다는 것은 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 것이다. $P(x)$는 아래의 각 $J$의 원소 $x$에 관한 열린 문장이고 $\varphi$는 $J$ 위의 실함수이다.
   - (i) $J$가 $[a, b)$, $(a, b)$, $(-\infty, b)$ 가운데 하나이면 $b^-$는 $J$의 자리이고, $P(x)$가 $J$의 오른쪽 끝 가까이에서 성립하는 것은 정확히 $P(x)$가 $b^-$ 가까이에서 성립할 때이다. 따라서 $\varphi$가 $J$의 오른쪽 끝에서 $\infty$($-\infty$)로 발산하는 것은 정확히 $\varphi$가 $b^-$에서 $\infty$($-\infty$)로 발산할 때이다.
   - (ii) $J$가 $[a, \infty)$, $(a, \infty)$, $\mathbb{R}$ 가운데 하나이면 $\infty$는 $J$의 자리이고, $P(x)$가 $J$의 오른쪽 끝 가까이에서 성립하는 것은 정확히 $P(x)$가 $\infty$ 가까이에서, 곧 충분히 큰 $x$에서 성립할 때이다. 따라서 $\varphi$가 $J$의 오른쪽 끝에서 $\infty$($-\infty$)로 발산하는 것은 정확히 $\varphi$가 $\infty$에서 $\infty$($-\infty$)로 발산할 때이다.
   - (iii) (왼쪽 끝) $J$가 $(a, b]$, $(a, b)$, $(a, \infty)$ 가운데 하나이면 $a^+$는 $J$의 자리이고, $P(x)$가 $J$의 왼쪽 끝 가까이에서 성립하는 것은 정확히 $a^+$ 가까이에서 성립할 때이다. $J$가 $(-\infty, b]$, $(-\infty, b)$, $\mathbb{R}$ 가운데 하나이면 $-\infty$는 $J$의 자리이고, $P(x)$가 $J$의 왼쪽 끝 가까이에서 성립하는 것은 정확히 $-\infty$ 가까이에서 성립할 때이다. 따라서 왼쪽 끝에서 $\infty$($-\infty$)로 발산하는 것은 정확히 그 자리에서 $\infty$($-\infty$)로 발산할 때이다.
   - (iv) (수렴과의 관계) $J$가 최댓값을 갖지 않는 구간이고 $\varphi$가 $J$의 오른쪽 끝에서 $\infty$나 $-\infty$로 발산하면, $\varphi$는 $J$의 오른쪽 끝에서 수렴하지 않는다. 왼쪽 끝도 같다. 따라서 이상적분이 $\infty$나 $-\infty$로 발산하면 그 이상적분은 발산한다.
   - (v) (시작점 옮기기) (5)의 $J$, $f$, $c$에 대하여, $f$의 이상적분이 $\infty$($-\infty$)로 발산하는 것은 정확히 $\int_c^b f$(또는 $\int_c^\infty f$)로 쓰는 $f|_{J'}$의 이상적분이 $\infty$($-\infty$)로 발산할 때이다. 왼쪽 끝도 같다.
:::

:::english
Intervals and the notation for bounded intervals are as in [[interval]], and $[a, \infty)$, $(a, \infty)$, $(-\infty, b]$, $(-\infty, b)$ are as in [[unbounded-interval-notation]]. Riemann integrability and "integrable on $[c, d]$" are as in [[riemann-integral]] (its (4)); the oriented integral $\int_\alpha^\beta f$ and "integrable between $\alpha$ and $\beta$" are as in [[oriented-integral]]; base points and $F(x) = \int_p^x f$ are as in [[fundamental-theorem-of-calculus-second-form]]. Maximum, minimum, upper bound, lower bound and bounded above or below are as in [[upper-bound-and-supremum]]; the sets $A_{<c}$, $A_{>c}$, one-sided convergence and the symbols $\lim_{x \to c^-}$, $\lim_{x \to c^+}$ are as in [[one-sided-limit]]; convergence at $\infty$ and $-\infty$ and the symbols $\lim_{x \to \infty}$, $\lim_{x \to -\infty}$ are as in [[limit-at-infinity]]. Real-valued functions and restrictions are as in [[real-valued-function]], continuity as in [[continuous-function]], monotone as in [[monotone-implies-integrable]], and the absolute value and $\max\{p, q\}$, $\min\{p, q\}$ as in [[absolute-value]].

**Local integrability.** Let $I$ be an interval and $f : I \to \mathbb{R}$ a real-valued function on $I$. We say $f$ is **locally integrable on $I$** exactly when $f$ is integrable on $[c, d]$ for all elements $c$, $d$ of $I$ with $c < d$. Here $[c, d] \subseteq I$ by (4) of [[interval]], so "integrable on $[c, d]$" has the meaning of (4) of [[riemann-integral]].

**Convergence at an end of an interval.** Let $J$ be an interval with no maximum, $\varphi : J \to \mathbb{R}$ a real-valued function and $L$ a real number. We say $\varphi$ **converges to $L$ at the right end of $J$** exactly when for every positive real $\varepsilon$ there is an element $r$ of $J$ such that $|\varphi(x) - L| < \varepsilon$ for every element $x$ of $J$ with $r \le x$. In quantifiers, exactly when
$$
\begin{aligned}
&\forall \varepsilon \in \mathbb{R},\ \Bigl(\varepsilon > 0 \Rightarrow \exists r \in J,\ \forall x \in J, \\
&\qquad \bigl(r \le x \Rightarrow |\varphi(x) - L| < \varepsilon\bigr)\Bigr)
\end{aligned}
$$
is true. The number $r$ may depend on $\varepsilon$. If $J$ is an interval with no minimum, we say $\varphi$ **converges to $L$ at the left end of $J$** exactly when for every positive real $\varepsilon$ there is an element $r$ of $J$ such that $|\varphi(x) - L| < \varepsilon$ for every element $x$ of $J$ with $x \le r$. We say $\varphi$ **converges** at the right (left) end of $J$ exactly when it converges there to some real number. These words are not used for the right end of an interval with a maximum, nor for the left end of an interval with a minimum. By (iii) and (iv) of (2) below, the real number of convergence is unique.

**Near an end, divergence to infinity at an end.** Let $J$ be an interval with no maximum. An open sentence $P(x)$ about elements $x$ of $J$ **holds near the right end of $J$** exactly when there is an element $r$ of $J$ such that $P(x)$ is true for every element $x$ of $J$ with $r \le x$. In these words, $\varphi$ converges to $L$ at the right end of $J$ exactly when for every positive real $\varepsilon$, "$|\varphi(x) - L| < \varepsilon$" holds near the right end of $J$. A function $\varphi : J \to \mathbb{R}$ **diverges to $\infty$ at the right end of $J$** exactly when for every real $M$, "$M < \varphi(x)$" holds near the right end of $J$, and **diverges to $-\infty$** exactly when for every real $M$, "$\varphi(x) < M$" does. If $J$ is an interval with no minimum, replacing "$r \le x$" by "$x \le r$" defines in the same way **holding near the left end of $J$** and divergence to $\infty$, $-\infty$ at the left end. Here $\infty$, $-\infty$ are parts of these phrases.

**Improper integrals.** Let $J$ be $[a, b)$ (real $a$, $b$ with $a < b$) or $[a, \infty)$ ($a$ real), and let $f : J \to \mathbb{R}$ be locally integrable on $J$. By (i) and (ii) of (2), $J$ is an interval with no maximum, and by (i) of (1), $f$ is integrable between any two points of $J$, so the function of [[fundamental-theorem-of-calculus-second-form]] with base point $a$,
$$
F(x) = \int_a^x f \qquad (x \in J),
$$
exists. The **improper integral** of $f$ **converges** exactly when $F$ converges at the right end of $J$; then the limit is called the value of the improper integral of $f$, written
$$
\int_a^b f
$$
if $J = [a, b)$ and $\int_a^\infty f$ if $J = [a, \infty)$. If the improper integral of $f$ does not converge, we say it **diverges**. With a variable of integration we also write $\int_a^b f(x)\,dx$, $\int_a^\infty f(x)\,dx$, under the same convention on the letter as for the variable of integration in [[riemann-integral]].

The left end is treated likewise. If $J$ is $(a, b]$ ($a < b$) or $(-\infty, b]$ and $f : J \to \mathbb{R}$ is locally integrable on $J$, then by (iv) of (2) $J$ is an interval with no minimum, and by (i) of (1) there is the function $G : J \to \mathbb{R}$ given by $G(x) = \int_x^b f$. The improper integral of $f$ converges exactly when $G$ converges at the left end of $J$, and the limit is written $\int_a^b f$ if $J = (a, b]$ and $\int_{-\infty}^b f$ if $J = (-\infty, b]$. If it does not converge, we say it diverges. The words "the improper integral converges" or "diverges" are not used for functions that are not locally integrable.

**Improper integrals diverging to infinity.** In the right-end case above, if $F$ diverges to $\infty$ ($-\infty$) at the right end of $J$, we say the **improper integral** of $f$ **diverges to $\infty$ ($-\infty$)**; in the left-end case we say so when $G$ diverges to $\infty$ ($-\infty$) at the left end of $J$. By (iv) of (6) below, the improper integral then diverges. Expressions such as $\int_a^b f = \infty$ are not used.

**Conventions on the symbols.** If $f : [a, b) \to \mathbb{R}$, then $b$ is not in the domain, so $[a, b]$ is not contained in the domain, and neither (4) of [[riemann-integral]] nor [[oriented-integral]] gives the symbol $\int_a^b f$ a meaning for this $f$. Hence the symbol $\int_a^b f$ above does not clash with those symbols. The same holds for $\int_a^b f$ with $f : (a, b] \to \mathbb{R}$. In the symbols $\int_a^\infty f$, $\int_{-\infty}^b f$, the $\infty$ and $-\infty$ are not real numbers but parts of the symbols. These symbols are used only when the improper integral converges, and then they denote a single real number. When the symbols are applied to $h$ by the convention on larger domains, "the improper integral of $h$ diverges to $\infty$" likewise refers to the same restriction.

**Larger domains.** Let $D \subseteq \mathbb{R}$ and $h : D \to \mathbb{R}$. If $[a, b) \subseteq D$, $b \notin D$, and $h|_{[a, b)}$ is locally integrable on $[a, b)$, then "the improper integral $\int_a^b h$ of $h$" means the improper integral of $h|_{[a, b)}$ and its value. Likewise, if $[a, \infty) \subseteq D$ then $\int_a^\infty h$ refers to $h|_{[a, \infty)}$; if $(a, b] \subseteq D$ and $a \notin D$ then $\int_a^b h$ refers to $h|_{(a, b]}$; and if $(-\infty, b] \subseteq D$ then $\int_{-\infty}^b h$ refers to $h|_{(-\infty, b]}$. If $D$ is the $J$ above itself, then $h|_J = h$, so this agrees with the definition above. If $b \in D$ and $[a, b] \subseteq D$, then $\int_a^b h$ is not given by this convention but keeps the meaning of (4) of [[riemann-integral]].

The following hold.

1. (Local integrability) Let $I$ be an interval and $f : I \to \mathbb{R}$.
   - (i) (Same as the hypothesis of the fundamental theorem) $f$ is locally integrable on $I$ exactly when $f$ is integrable between any two points of $I$. That is, local integrability is the hypothesis of [[fundamental-theorem-of-calculus-second-form]].
   - (ii) (Restriction) If $f$ is locally integrable on $I$ and $I'$ is an interval contained in $I$, then $f|_{I'}$ is locally integrable on $I'$.
   - (iii) (Examples) If $f$ is a continuous function or a monotone function, then $f$ is locally integrable on $I$. If $a < b$ and $f : [a, b] \to \mathbb{R}$ is Riemann integrable, then $f$ is locally integrable on $[a, b]$.
   - (iv) (Only closed intervals starting at an end) If $a$ is the minimum of $I$, then $f$ is locally integrable on $I$ exactly when $f$ is integrable on $[a, c]$ for every element $c$ of $I$ with $a < c$. If $b$ is the maximum of $I$, then $f$ is locally integrable on $I$ exactly when $f$ is integrable on $[c, b]$ for every element $c$ of $I$ with $c < b$.
2. (Convergence at an end, one-sided limits and limits at infinity) Below, $\varphi$ is a real-valued function on each $J$ and $L$ is a real number. For real $a$, $b$ with $a < b$:
   - (i) If $J$ is one of $[a, b)$, $(a, b)$, $(-\infty, b)$, then $J$ has no maximum, every element of $J$ is less than $b$ (that is, $J_{<b} = J$), and $b$ is a cluster point of $J_{<b}$. The function $\varphi$ converges to $L$ at the right end of $J$ exactly when $\varphi$ converges to $L$ from the left at $b$.
   - (ii) If $J$ is one of $[a, \infty)$, $(a, \infty)$, $\mathbb{R}$, then $J$ has no maximum and is not bounded above. The function $\varphi$ converges to $L$ at the right end of $J$ exactly when $\varphi$ converges to $L$ at $\infty$.
   - (iii) (Uniqueness) If $J$ is an interval with no maximum and $\varphi$ converges to $L$ at the right end of $J$ and also to a real number $L'$, then $L = L'$.
   - (iv) (Left end) If $J$ is one of $(a, b]$, $(a, b)$, $(a, \infty)$, then $J$ has no minimum, every element of $J$ is greater than $a$ (that is, $J_{>a} = J$), $a$ is a cluster point of $J_{>a}$, and $\varphi$ converges to $L$ at the left end of $J$ exactly when $\varphi$ converges to $L$ from the right at $a$. If $J$ is one of $(-\infty, b]$, $(-\infty, b)$, $\mathbb{R}$, then $J$ has no minimum and is not bounded below, and $\varphi$ converges to $L$ at the left end of $J$ exactly when $\varphi$ converges to $L$ at $-\infty$. If $J$ is an interval with no minimum and $\varphi$ converges to $L$ at the left end of $J$ and also to a real number $L'$, then $L = L'$.
3. (A larger $r$, and tails) Let $J$ be an interval with no maximum, $\varphi : J \to \mathbb{R}$ and $L$ a real number.
   - (i) (A larger $r$) If a positive real $\varepsilon$ and $r \in J$ satisfy "$|\varphi(x) - L| < \varepsilon$ for every element $x$ of $J$ with $r \le x$", and $r' \in J$ with $r \le r'$, then $r'$ satisfies it too.
   - (ii) (Tails) Let $c \in J$ and $J' = \{x \in J : c \le x\}$. Then $J'$ is an interval with no maximum and $c$ is the minimum of $J'$. The function $\varphi$ converges to $L$ at the right end of $J$ exactly when $\varphi|_{J'}$ converges to $L$ at the right end of $J'$.
   - (iii) (Left end) If $J$ is an interval with no minimum, then (i) with "$r \le x$", "$r \le r'$" replaced by "$x \le r$", "$r' \le r$" holds for the left end; for $c \in J$, the set $J'' = \{x \in J : x \le c\}$ is an interval with no minimum and $c$ is its maximum; and $\varphi$ converges to $L$ at the left end of $J$ exactly when $\varphi|_{J''}$ converges to $L$ at the left end of $J''$.
4. (Writing with limit symbols) Let $f$ be locally integrable on $J$. If $J = [a, b)$, then the improper integral of $f$ converges exactly when the function whose value at $x$ is $\int_a^x f$ converges from the left at $b$, and then
   $$
   \int_a^b f = \lim_{x \to b^-} \int_a^x f.
   $$
   Likewise, if $J = [a, \infty)$ then $\int_a^\infty f = \lim_{x \to \infty} \int_a^x f$; if $J = (a, b]$ then $\int_a^b f = \lim_{x \to a^+} \int_x^b f$; and if $J = (-\infty, b]$ then $\int_{-\infty}^b f = \lim_{x \to -\infty} \int_x^b f$. Each equation also says that if one side exists, so does the other.
5. (Moving the starting point) Let $J$ be $[a, b)$ or $[a, \infty)$, let $f : J \to \mathbb{R}$ be locally integrable on $J$, and let $c \in J$. The set $J' = \{x \in J : c \le x\}$ is $[c, b)$ if $J = [a, b)$ and $[c, \infty)$ if $J = [a, \infty)$, and $f|_{J'}$ is locally integrable on $J'$. The improper integral of $f$ converges exactly when $\int_c^b f$ (or $\int_c^\infty f$) converges, and then
   $$
   \int_a^b f = \int_a^c f + \int_c^b f
   $$
   (with $\infty$ in place of $b$ if $J = [a, \infty)$). The term $\int_a^c f$ on the right is an oriented integral. The same holds at the left end: if $J$ is $(a, b]$ or $(-\infty, b]$ and $c \in J$, then $\{x \in J : x \le c\}$ is $(a, c]$ or $(-\infty, c]$, the improper integral of $f$ converges exactly when $\int_a^c f$ (or $\int_{-\infty}^c f$) converges, and then $\int_a^b f = \int_a^c f + \int_c^b f$ ($-\infty$ may stand in place of $a$, and the term $\int_c^b f$ on the right is an oriented integral).
6. (Near an end and places of limits) For real $a$, $b$ with $a < b$; places of limits, "holding near a place", and divergence to $\infty$, $-\infty$ at a place are as in [[function-diverges-to-infinity]]. Below, $P(x)$ is an open sentence about elements $x$ of each $J$, and $\varphi$ is a real-valued function on $J$.
   - (i) If $J$ is one of $[a, b)$, $(a, b)$, $(-\infty, b)$, then $b^-$ is a place of $J$, and $P(x)$ holds near the right end of $J$ exactly when $P(x)$ holds near $b^-$. Hence $\varphi$ diverges to $\infty$ ($-\infty$) at the right end of $J$ exactly when $\varphi$ diverges to $\infty$ ($-\infty$) at $b^-$.
   - (ii) If $J$ is one of $[a, \infty)$, $(a, \infty)$, $\mathbb{R}$, then $\infty$ is a place of $J$, and $P(x)$ holds near the right end of $J$ exactly when $P(x)$ holds near $\infty$, that is, for sufficiently large $x$. Hence $\varphi$ diverges to $\infty$ ($-\infty$) at the right end of $J$ exactly when $\varphi$ diverges to $\infty$ ($-\infty$) at $\infty$.
   - (iii) (Left end) If $J$ is one of $(a, b]$, $(a, b)$, $(a, \infty)$, then $a^+$ is a place of $J$, and $P(x)$ holds near the left end of $J$ exactly when it holds near $a^+$. If $J$ is one of $(-\infty, b]$, $(-\infty, b)$, $\mathbb{R}$, then $-\infty$ is a place of $J$, and $P(x)$ holds near the left end of $J$ exactly when it holds near $-\infty$. Hence divergence to $\infty$ ($-\infty$) at the left end is exactly divergence to $\infty$ ($-\infty$) at that place.
   - (iv) (Relation to convergence) If $J$ is an interval with no maximum and $\varphi$ diverges to $\infty$ or $-\infty$ at the right end of $J$, then $\varphi$ does not converge at the right end of $J$. The same holds at the left end. Hence an improper integral diverging to $\infty$ or $-\infty$ diverges.
   - (v) (Moving the starting point) For $J$, $f$, $c$ as in (5), the improper integral of $f$ diverges to $\infty$ ($-\infty$) exactly when the improper integral of $f|_{J'}$, written $\int_c^b f$ (or $\int_c^\infty f$), diverges to $\infty$ ($-\infty$). The same holds at the left end.
:::

## 직관

리만 적분은 닫힌구간 위의 유계함수에만 있습니다. 끝점 하나가 정의역에서 빠지거나 구간이 한쪽으로 끝없이 뻗으면, $f$가 구간 안의 닫힌구간마다 적분가능하더라도 그것으로 얻는 것은 $\int_a^x f$들뿐이고 "끝까지의 적분"은 없습니다. 이상적분은 $x$를 그 끝으로 보낼 때 $\int_a^x f$가 한 수로 모이면 그 수를 끝까지의 적분으로 삼습니다. 물이 새는 양동이에 물을 붓는 것에 비유하면, $\int_a^x f$는 시각 $x$까지 고인 물의 양이고, 이상적분은 시간이 끝으로 갈 때 물의 양이 어떤 값에 다가가는지를 묻습니다. 비유가 맞지 않는 곳은, $f$가 음수일 수도 있어 "고인 양"이 줄기도 한다는 것입니다.

끝이 실수 $b$일 때는 [[one-sided-limit|한쪽 극한]]으로, 끝이 없을 때는 [[limit-at-infinity|무한대에서의 극한]]으로 "끝으로 보낸다"를 말할 수 있습니다. 이 항목은 둘을 한 문장으로 쓰려고 "끝에서 수렴한다"를 구간의 한 점 $r$로 정합니다. "$r$보다 오른쪽의 모든 점에서 $\varepsilon$보다 가깝다"는 말은 끝이 $b$이든 끝이 없든 같은 뜻을 가지고, (2)가 그것이 앞의 두 극한과 같다는 것을 보입니다.

국소 적분가능은 "끝까지는 몰라도 구간 안에 놓인 닫힌구간마다 적분이 있다"는 조건입니다. 이 조건은 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]이 $F(x) = \int_a^x f$를 만들 때 쓴 가정 "어느 두 점 사이에서도 적분가능"과 같은 것이고((1)의 (i)), 그래서 이상적분은 그 $F$의 끝에서의 극한입니다.

## 성질의 증명

:::proof
(K…)는 [[real-number-arithmetic]], (W…)는 [[real-order-axioms]]의 진술이다. "순서 성질 (1)"처럼 쓴 것은 [[order-properties-of-reals]]의 번호, "절댓값 (10)"은 [[absolute-value]]의 번호, "구간 (4)"는 [[interval]]의 번호, "기호 (2)"는 [[unbounded-interval-notation]]의 번호, "적분 (4)"는 [[riemann-integral]]의 번호, "방향 (2)"는 [[oriented-integral]]의 번호, "기본정리 (1)"은 [[fundamental-theorem-of-calculus-second-form|기본정리 (둘째 꼴)]]의 번호, "한쪽 (1)"은 [[one-sided-limit]]의 번호, "무한대 (1)"은 [[limit-at-infinity]]의 번호이다. 다음 사실을 여러 번 쓴다.

- (ㄱ) $E$가 $\mathbb{R}$의 부분집합이고 $y \in E$일 때, $y$가 $E$의 최댓값이 아닌 것은 정확히 $y < z$인 $z \in E$가 있을 때이다. $y \in E$이므로 최댓값의 정의에 의해 $y$가 최댓값인 것은 정확히 모든 $z \in E$에서 $z \le y$일 때이고, 순서 성질 (1)의 (iii)에 의해 그렇지 않은 것은 정확히 $y < z$인 $z \in E$가 있을 때이다. 같은 꼴로 $y$가 $E$의 최솟값이 아닌 것은 정확히 $z < y$인 $z \in E$가 있을 때이다.

**정의에 쓰인 사실.** 이상적분의 정의에서 $F$는 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 첫 문단의 함수이고, 그 문단은 $J$가 구간이고 $f$가 $J$의 어느 두 점 사이에서도 적분가능할 것을 요구한다. $J = [a, b)$는 구간 (1)에 의해, $J = [a, \infty)$는 기호 (1)에 의해 구간이고, 밑점 $a$는 $J$의 원소이다. 왼쪽 끝의 $G$는, (1)의 (i)에 의해 $f$가 $x$와 $b$ 사이에서 적분가능하므로 방향 있는 적분 $\int_x^b f$가 $J$의 각 원소 $x$마다 실수 하나로 정해져 [[real-valued-function]]의 (1)로 정한 함수이다.

**1의 증명.** (i) $f$가 국소 적분가능하다고 하고 $\alpha$, $\beta$를 $I$의 원소라 하자. $\alpha < \beta$이면 국소 적분가능의 정의에 의해 $f$는 $[\alpha, \beta]$에서 적분가능하고, 이것이 [[oriented-integral]]의 정의의 첫 경우이다. $\beta < \alpha$이면 $f$는 $[\beta, \alpha]$에서 적분가능하고 이것이 둘째 경우이다. $\alpha = \beta$이면 셋째 경우이다. 따라서 $f$는 $\alpha$와 $\beta$ 사이에서 적분가능하다. 거꾸로 $f$가 $I$의 어느 두 점 사이에서도 적분가능하고 $c < d$인 $c, d \in I$를 잡으면, $f$는 $c$와 $d$ 사이에서 적분가능하고, $c < d$이므로 순서 성질 (1)의 (i)에 의해 둘째·셋째 경우는 일어나지 않아 첫 경우, 곧 $f$가 $[c, d]$에서 적분가능하다.

(ii) $c < d$인 $I'$의 원소 $c$, $d$를 잡자. $c, d \in I$이므로 $f$는 $[c, d]$에서 적분가능하다. 구간 (4)에 의해 $[c, d] \subseteq I'$이고, $[c, d]$의 모든 $x$에서 [[real-valued-function]]의 (6)에 의해 $f|_{I'}(x) = f(x)$이므로, 적분 (4)의 마지막 문장에 의해 $f|_{I'}$도 $[c, d]$에서 적분가능하다.

(iii) $c < d$인 $I$의 원소 $c$, $d$를 잡자. 구간 (4)에 의해 $[c, d] \subseteq I$이다. $f$가 연속함수이면 $[c, d]$의 모든 점에서 연속이므로 $[c, d]$에서 연속이고([[continuous-function]]의 정의), [[continuous-implies-integrable]]의 (2)에 의해 $f$는 $[c, d]$에서 적분가능하다. $f$가 단조이면 [[monotone-implies-integrable]]의 (4)의 둘째 문장에 의해 $f$는 $[c, d]$에서 적분가능하다. $f : [a, b] \to \mathbb{R}$가 리만 적분가능하고 $c < d$인 $c, d \in [a, b]$를 잡으면, 방향 (2)에 의해 $f$는 $c$와 $d$ 사이에서 적분가능하고, $c < d$이므로 (i)의 증명에서처럼 $[c, d]$에서 적분가능하다.

(iv) $a$가 $I$의 최솟값이라 하자. $f$가 국소 적분가능하면 $a < c$인 $c \in I$에서 $a$와 $c$가 $I$의 원소이므로 정의에 의해 $f$는 $[a, c]$에서 적분가능하다. 거꾸로 그 조건이 성립하고 $c < d$인 $c, d \in I$를 잡자. $a$는 최솟값이므로 $a \le c$이고, 순서 성질 (1)의 (v)에 의해 $a < d$이다. 가정에 의해 $f$는 $[a, d]$에서 적분가능하다. 구간 (4)에 의해 $[a, d] \subseteq I$이고, $c$와 $d$는 $[a, d]$의 원소이므로($a \le c < d$, $a < d \le d$) 방향 (2)에 의해 $f$는 $c$와 $d$ 사이에서 적분가능하며, $c < d$이므로 $[c, d]$에서 적분가능하다. $b$가 $I$의 최댓값인 경우: 국소 적분가능하면 $c < b$인 $c \in I$에서 $f$는 $[c, b]$에서 적분가능하다. 거꾸로 $c < d$인 $c, d \in I$를 잡으면 $d \le b$이고 순서 성질 (1)의 (v)에 의해 $c < b$이므로 $f$는 $[c, b]$에서 적분가능하고, $c$와 $d$는 $[c, b]$의 원소이므로 방향 (2)에 의해 $f$는 $[c, d]$에서 적분가능하다.

**2의 증명.** (i) $x \in J$라 하자. 세 집합의 정의에 의해 $x < b$이다. 순서 성질 (8)에 의해 $m = \frac{x + b}{2}$는 $x < m < b$를 만족한다. $J = [a, b)$이면 $a \le x < m$에서 순서 성질 (1)의 (v)에 의해 $a \le m$이므로 $m \in J$이고, $J = (a, b)$이면 $a < x < m$에서 (W2)에 의해 $a < m$이므로 $m \in J$이며, $J = (-\infty, b)$이면 $m < b$이므로 $m \in J$이다. (ㄱ)에 의해 $x$는 $J$의 최댓값이 아니다. $J$의 모든 원소가 $b$보다 작으므로 $J_{<b} = \{x \in J : x < b\} = J$이다. $J = [a, b)$이거나 $J = (a, b)$이면 구간 (3)에 의해 $(a, b) \subseteq J$이고, $J = (-\infty, b)$이면, 순서 성질 (5)의 (ii)의 $0 < 1$에 순서 성질 (2)의 (ii)로 $b - 1$을 더해 (K…)로 정리하면 $b - 1 < b$이고, $(b - 1, b)$의 원소는 $b$보다 작으므로 $(b - 1, b) \subseteq J$이다. 어느 경우든 $a' < b$인 실수 $a'$이 있어 $(a', b) \subseteq J$이므로 한쪽 (2)의 (ii)에 의해 $b$는 $J_{<b}$의 집적점이다.

$\varphi$가 $J$의 오른쪽 끝에서 $L$로 수렴한다고 하고 양수 $\varepsilon$을 잡자. 정의에 의해 $r \in J$가 있어 $r \le x$인 $x \in J$에서 $|\varphi(x) - L| < \varepsilon$이다. $r < b$이므로 순서 성질 (3)의 (i)에 의해 $\delta = b - r$은 양수이고 $b - \delta = r$이다. $x \in J$이고 $b - \delta < x < b$이면 $r < x$, 곧 $r \le x$이므로 $|\varphi(x) - L| < \varepsilon$이다. 한쪽 (1)에 의해 $\varphi$는 $b$에서 왼쪽에서 $L$로 수렴한다. 거꾸로 $\varphi$가 $b$에서 왼쪽에서 $L$로 수렴한다고 하고 양수 $\varepsilon$을 잡자. 한쪽 (1)에 의해 양수 $\delta$가 있어 $x \in J$, $b - \delta < x < b$이면 $|\varphi(x) - L| < \varepsilon$이다. $b$가 $J_{<b}$의 집적점이므로 한쪽 (2)의 (i)에 의해 $b - \delta < r < b$인 $r \in J$가 있다. $x \in J$이고 $r \le x$이면, 순서 성질 (1)의 (v)에 의해 $b - \delta < x$이고 $J$의 원소이므로 $x < b$이어서 $|\varphi(x) - L| < \varepsilon$이다. 따라서 $\varphi$는 $J$의 오른쪽 끝에서 $L$로 수렴한다.

(ii) 기호 (2)의 (i), (iii)에 의해 $J$는 최댓값을 갖지 않고 위로 유계가 아니다. $\varphi$가 $J$의 오른쪽 끝에서 $L$로 수렴한다고 하고 양수 $\varepsilon$을 잡아 정의의 $r$를 두자. $K = r$로 두면 $x \in J$이고 $K < x$일 때 $r \le x$이므로 $|\varphi(x) - L| < \varepsilon$이다. 따라서 [[limit-at-infinity|무한대에서의 극한]]의 정의에 의해 $\varphi$는 $\infty$에서 $L$로 수렴한다. 거꾸로 $\varphi$가 $\infty$에서 $L$로 수렴한다고 하고 양수 $\varepsilon$을 잡자. 정의에 의해 실수 $K$가 있어 $x \in J$, $K < x$이면 $|\varphi(x) - L| < \varepsilon$이다. $J$는 위로 유계가 아니므로 무한대 (1)에 의해 $K < r$인 $r \in J$가 있다. $x \in J$이고 $r \le x$이면 순서 성질 (1)의 (v)에 의해 $K < x$이므로 $|\varphi(x) - L| < \varepsilon$이다.

(iii) $L \ne L'$이라 하자. [[absolute-value|절댓값]]의 (2)에 의해 $|L - L'|$은 양수이고 $\varepsilon = \frac{|L - L'|}{2}$도 양수이다(순서 성질 (8)). 정의에 의해 $r \in J$가 있어 $r \le x$인 $x \in J$에서 $|\varphi(x) - L| < \varepsilon$이고, $r' \in J$가 있어 $r' \le x$인 $x \in J$에서 $|\varphi(x) - L'| < \varepsilon$이다. 절댓값 (10)에 의해 $x = \max\{r, r'\}$는 $r$이거나 $r'$이므로 $J$의 원소이고, $r \le x$이며 $r' \le x$이다. [[triangle-inequality|삼각부등식]]의 (4)와 [[absolute-value|절댓값]]의 (3)에 의해
$$
\begin{aligned}
|L - L'| &\le |L - \varphi(x)| + |\varphi(x) - L'| \\
&< \varepsilon + \varepsilon = |L - L'|
\end{aligned}
$$
이고(순서 성질 (2)의 (iv)), 이것은 순서 성질 (1)의 (i)에 의해 성립하지 않는다. 따라서 $L = L'$이다.

(iv) 첫 경우. $x \in J$이면 세 집합의 정의에 의해 $a < x$이고, 순서 성질 (8)에 의해 $m = \frac{a + x}{2}$는 $a < m < x$를 만족한다. $J = (a, b]$이면 $m < x \le b$에서 $m \le b$이므로, $J = (a, b)$이면 $m < x < b$에서 (W2)에 의해 $m < b$이므로, $J = (a, \infty)$이면 바로 $m \in J$이다. (ㄱ)에 의해 $x$는 $J$의 최솟값이 아니다. $J$의 모든 원소가 $a$보다 크므로 $J_{>a} = J$이다. $J = (a, b]$이거나 $(a, b)$이면 구간 (3)에 의해 $(a, b) \subseteq J$이고, $J = (a, \infty)$이면 $0 < 1$과 순서 성질 (2)의 (ii)에 의해 $a < a + 1$이고 $(a, a + 1)$의 원소는 $a$보다 커서 $(a, a + 1) \subseteq J$이므로, 한쪽 (8)이 말하는 한쪽 (2)의 (ii)의 오른쪽 판에 의해 $a$는 $J_{>a}$의 집적점이다. $\varphi$가 $J$의 왼쪽 끝에서 $L$로 수렴한다고 하고 양수 $\varepsilon$에 대한 $r$를 두자. $a < r$이므로 $\delta = r - a$는 양수이고 $a + \delta = r$이다. $x \in J$이고 $a < x < a + \delta$이면 $x < r$, 곧 $x \le r$이므로 $|\varphi(x) - L| < \varepsilon$이다. 한쪽 (1)의 오른쪽 판(한쪽 (8))에 의해 $\varphi$는 $a$에서 오른쪽에서 $L$로 수렴한다. 거꾸로 그렇다고 하고 양수 $\varepsilon$을 잡으면, 한쪽 (1)의 오른쪽 판에 의해 양수 $\delta$가 있어 $x \in J$, $a < x < a + \delta$이면 $|\varphi(x) - L| < \varepsilon$이고, 한쪽 (2)의 (i)의 오른쪽 판에 의해 $a < r < a + \delta$인 $r \in J$가 있다. $x \in J$이고 $x \le r$이면 $a < x$이고 순서 성질 (1)의 (v)에 의해 $x < a + \delta$이므로 $|\varphi(x) - L| < \varepsilon$이다.

둘째 경우. 기호 (2)의 (ii), (iii)에 의해 $J$는 최솟값을 갖지 않고 아래로 유계가 아니다. $\varphi$가 $J$의 왼쪽 끝에서 $L$로 수렴하면, 양수 $\varepsilon$에 대한 $r$를 $K$로 두어 $x \in J$, $x < K$일 때 $x \le r$이므로 $|\varphi(x) - L| < \varepsilon$이고, [[limit-at-infinity|무한대에서의 극한]]의 $-\infty$의 정의에 의해 $\varphi$는 $-\infty$에서 $L$로 수렴한다. 거꾸로 $\varphi$가 $-\infty$에서 $L$로 수렴하면, 양수 $\varepsilon$에 대하여 실수 $K$가 있어 $x \in J$, $x < K$이면 $|\varphi(x) - L| < \varepsilon$이고, 무한대 (9)의 (i)에 의해 $r < K$인 $r \in J$가 있으며, $x \in J$이고 $x \le r$이면 순서 성질 (1)의 (v)에 의해 $x < K$이므로 $|\varphi(x) - L| < \varepsilon$이다.

유일성. $L \ne L'$이라 하고 (iii)과 같이 $\varepsilon = \frac{|L - L'|}{2}$와 $r$, $r'$을 두되, 이번에는 $x \le r$, $x \le r'$인 $x \in J$에서의 부등식을 쓴다. 절댓값 (10)에 의해 $x = \min\{r, r'\}$는 $J$의 원소이고 $x \le r$, $x \le r'$이므로 (iii)과 같은 식으로 $|L - L'| < |L - L'|$이 되어 모순이다.

**3의 증명.** (i) $x \in J$이고 $r' \le x$이면 $r \le r'$과 순서 성질 (1)의 (v)에 의해 $r \le x$이므로 $|\varphi(x) - L| < \varepsilon$이다.

(ii) $c$는 $J$의 최댓값이 아니므로 (ㄱ)에 의해 $c < y$인 $y \in J$가 있다. $c \le c$이고 $c \le y$이므로 $c$와 $y$는 $J'$의 서로 다른 두 원소이다. $x$, $z$가 $J'$의 원소이고 $x < w < z$인 실수 $w$가 있으면, $J$가 구간이므로 [[interval]]의 정의 (ii)에 의해 $w \in J$이고, $c \le x < w$이므로 순서 성질 (1)의 (v)에 의해 $c \le w$이어서 $w \in J'$이다. 따라서 $J'$은 구간이다. $J'$의 모든 원소 $x$는 $c \le x$이고 $c \in J'$이므로 $c$는 $J'$의 최솟값이다. $M \in J'$이라 하자. $M \in J$이고 $M$은 $J$의 최댓값이 아니므로 (ㄱ)에 의해 $M < z$인 $z \in J$가 있고, $c \le M < z$이므로 $z \in J'$이다. (ㄱ)에 의해 $M$은 $J'$의 최댓값이 아니다.

$\varphi$가 $J$의 오른쪽 끝에서 $L$로 수렴한다고 하고 양수 $\varepsilon$에 대한 $r \in J$를 두자. 절댓값 (10)에 의해 $r' = \max\{r, c\}$는 $r$이거나 $c$이므로 $J$의 원소이고, $c \le r'$이므로 $r' \in J'$이며, $r \le r'$이다. $x \in J'$이고 $r' \le x$이면 $x \in J$이고 (i)에 의해 $\bigl|\varphi|_{J'}(x) - L\bigr| = |\varphi(x) - L| < \varepsilon$이다([[real-valued-function]]의 (6)). 따라서 $\varphi|_{J'}$은 $J'$의 오른쪽 끝에서 $L$로 수렴한다. 거꾸로 $\varphi|_{J'}$이 그렇다고 하고 양수 $\varepsilon$에 대한 $r \in J'$를 두자. $r \in J$이다. $x \in J$이고 $r \le x$이면 $c \le r \le x$이므로 $x \in J'$이고, $|\varphi(x) - L| = \bigl|\varphi|_{J'}(x) - L\bigr| < \varepsilon$이다.

(iii) 첫 문장: $x \in J$이고 $x \le r'$이면 $r' \le r$에서 $x \le r$이므로 부등식이 성립한다. 둘째 문장: $c$는 $J$의 최솟값이 아니므로 (ㄱ)에 의해 $y < c$인 $y \in J$가 있고, $c$와 $y$는 $J''$의 서로 다른 두 원소이다. $x, z \in J''$, $x < w < z$이면 $w \in J$이고 $w < z \le c$에서 $w \le c$이므로 $w \in J''$이다. 따라서 $J''$은 구간이고, 모든 원소가 $c$ 이하이며 $c \in J''$이므로 $c$는 그 최댓값이다. $m \in J''$이면 (ㄱ)에 의해 $z < m$인 $z \in J$가 있고 $z < m \le c$이므로 $z \in J''$이어서 $m$은 $J''$의 최솟값이 아니다. 셋째 문장: $\varphi$가 $J$의 왼쪽 끝에서 $L$로 수렴하면, 양수 $\varepsilon$에 대한 $r$를 $r'' = \min\{r, c\}$로 바꾸면 $r'' \in J''$, $r'' \le r$이고 첫 문장에 의해 $x \in J''$, $x \le r''$이면 $\bigl|\varphi|_{J''}(x) - L\bigr| < \varepsilon$이다. 거꾸로 $\varphi|_{J''}$이 그렇고 $r \in J''$이 양수 $\varepsilon$에 대한 것이면, $x \in J$, $x \le r$일 때 $x \le r \le c$이므로 $x \in J''$이고 $|\varphi(x) - L| < \varepsilon$이다.

**4의 증명.** $J = [a, b)$이면 이상적분의 정의와 (2)의 (i)에 의해 $f$의 이상적분이 $L$로 수렴하는 것은 정확히 $F$가 $b$에서 왼쪽에서 $L$로 수렴할 때이고, 한쪽 극한의 기호의 정의에 의해 이때 $\lim_{x \to b^-} F(x) = L$이다. $F(x) = \int_a^x f$이므로 이것이 등식이다. $J = [a, \infty)$이면 (2)의 (ii)와 무한대에서의 극한의 기호로, $J = (a, b]$이면 $G$와 (2)의 (iv)의 첫 경우, 한쪽 극한의 기호로, $J = (-\infty, b]$이면 $G$와 (2)의 (iv)의 둘째 경우, $-\infty$에서의 극한의 기호로 같다.

**5의 증명.** $J = [a, b)$이고 $c \in J$이면 $a \le c < b$이고, $J'$의 원소 $x$는 $c \le x < b$, 거꾸로 $c \le x < b$이면 $a \le x$(순서 성질 (1)의 (v))이므로 $J' = [c, b)$이다. $J = [a, \infty)$이면 기호 (4)에 의해 $J' = [c, \infty)$이다. $J'$은 구간이고($c < b$이므로 구간 (1), 또는 기호 (1)) $J' \subseteq J$이므로, (1)의 (ii)에 의해 $f|_{J'}$은 $J'$에서 국소 적분가능하다. 더 큰 정의역의 약속에 의해 $\int_c^b f$는 $f|_{J'}$의 이상적분이다($J = [a, b)$이면 $b \notin J$). $f|_{J'}$의 밑점 $c$인 함수를 $F_c(x) = \int_c^x f|_{J'}$($x \in J'$)로 두자. $x \in J'$이면 $c$와 $x$ 사이의 점은 [[oriented-integral]]의 (1)에 의해 $J'$의 원소이고 거기서 $f|_{J'}$과 $f$는 값이 같으므로, 방향 (5)에 의해 $F_c(x) = \int_c^x f$이다. 기본정리 (1)에 의해
$$
\begin{aligned}
F(x) &= \int_a^c f + \int_c^x f \\
&= K + F_c(x)
\end{aligned}
$$
이다. 여기서 $K = \int_a^c f$이다. 곧 $J'$ 위에서 $F|_{J'}(x) = K + F_c(x)$이다.

$f$의 이상적분이 $L$로 수렴하면, (3)의 (ii)에 의해 $F|_{J'}$은 $J'$의 오른쪽 끝에서 $L$로 수렴한다. 양수 $\varepsilon$에 대한 $r \in J'$를 두면, $r \le x$인 $x \in J'$에서 $|F_c(x) - (L - K)| = \bigl|F|_{J'}(x) - L\bigr| < \varepsilon$이므로 $F_c$는 $J'$의 오른쪽 끝에서 $L - K$로 수렴한다. 곧 $\int_c^b f$가 수렴하고 그 값은 $L - K$이므로 $L = K + \int_c^b f$이다. 거꾸로 $\int_c^b f$가 $M$으로 수렴하면, 같은 계산 $\bigl|F|_{J'}(x) - (K + M)\bigr| = |F_c(x) - M|$에 의해 $F|_{J'}$이 $J'$의 오른쪽 끝에서 $K + M$으로 수렴하고, (3)의 (ii)에 의해 $F$가 $J$의 오른쪽 끝에서 $K + M$으로 수렴한다.

왼쪽 끝. $J = (a, b]$이고 $c \in J$이면 같은 꼴로 $\{x \in J : x \le c\} = (a, c]$이고, $J = (-\infty, b]$이면 기호 (4)에 의해 $(-\infty, c]$이다. 이 집합을 $J''$으로 쓰면 (1)의 (ii)에 의해 $f|_{J''}$은 국소 적분가능하고, $\int_a^c f$(또는 $\int_{-\infty}^c f$)는 그 이상적분이다($J = (a, b]$이면 $a \notin J$). $x \in J''$에서 $G_c(x) = \int_x^c f|_{J''} = \int_x^c f$(방향 (5))이고 기본정리 (1)에 의해 $G(x) = \int_x^b f = \int_x^c f + \int_c^b f = G_c(x) + K'$, $K' = \int_c^b f$이다. 위와 같이 $|G_c(x) - (L - K')| = \bigl|G|_{J''}(x) - L\bigr|$와 (3)의 (iii)에 의해, $G$가 $J$의 왼쪽 끝에서 $L$로 수렴하는 것은 정확히 $G_c$가 $J''$의 왼쪽 끝에서 $L - K'$으로 수렴할 때이고, 이때 $\int_a^b f = \int_a^c f + \int_c^b f$이다.

**6의 증명.** 자리와 "자리 가까이"의 표는 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 정의의 것이고, $b^-$ 가까이는 [[one-sided-limit|한쪽 극한]]의 "$b$의 왼쪽 가까이", $\infty$ 가까이는 [[limit-at-infinity|무한대에서의 극한]]의 "충분히 큰 $x$"이다.

(i) (2)의 (i)에 의해 $b$는 $J_{<b}$의 집적점이므로 $b^-$는 $J$의 자리이고, $J$의 모든 원소는 $b$보다 작다. $P(x)$가 $J$의 오른쪽 끝 가까이에서 성립한다고 하고 그 $r \in J$를 두자. $\delta_0 = b - r$는 양수이고, $x \in J$이며 $b - \delta_0 < x < b$이면 $r < x$이므로 $P(x)$가 참이다. 곧 $P(x)$는 $b$의 왼쪽 가까이에서 성립한다. 거꾸로 양수 $\delta_0$이 있어 $x \in J$, $b - \delta_0 < x < b$이면 $P(x)$가 참이라 하자. 한쪽 (2)의 (i)에 의해 $b - \delta_0 < r < b$인 $r \in J$가 있고, $x \in J$이며 $r \le x$이면 순서 성질 (1)의 (v)에 의해 $b - \delta_0 < x$이고 $x < b$이므로 $P(x)$가 참이다. 둘째 문장은 첫 문장을 열린 문장 "$M < \varphi(x)$"("$\varphi(x) < M$")에 실수 $M$마다 쓴 것이다.

(ii) (2)의 (ii)에 의해 $J$는 위로 유계가 아니므로 $\infty$는 $J$의 자리이다. $P(x)$가 $J$의 오른쪽 끝 가까이에서 성립하고 그 $r$가 있으면, $K = r$로 두어 $x \in J$, $K < x$일 때 $r \le x$이므로 $P(x)$가 참이다. 거꾸로 실수 $K$가 있어 $x \in J$, $K < x$이면 $P(x)$가 참이라 하자. 무한대 (1)에 의해 $K < r$인 $r \in J$가 있고, $x \in J$, $r \le x$이면 $K < x$이므로 $P(x)$가 참이다. 둘째 문장은 (i)과 같이 열린 문장 "$M < \varphi(x)$"에 쓴다.

(iii) 첫 경우. (2)의 (iv)에 의해 $a$는 $J_{>a}$의 집적점이므로 $a^+$는 $J$의 자리이고, $J$의 모든 원소는 $a$보다 크다. $P(x)$가 $J$의 왼쪽 끝 가까이에서 성립하고 그 $r$가 있으면, $\delta_0 = r - a$는 양수이고 $x \in J$, $a < x < a + \delta_0$이면 $x < r$이므로 $P(x)$가 참이다. 거꾸로 양수 $\delta_0$이 있어 $x \in J$, $a < x < a + \delta_0$이면 $P(x)$가 참이라 하면, 한쪽 (2)의 (i)의 오른쪽 판(한쪽 (8))에 의해 $a < r < a + \delta_0$인 $r \in J$가 있고, $x \in J$, $x \le r$이면 $a < x$이고 $x < a + \delta_0$이므로 $P(x)$가 참이다. 둘째 경우. (2)의 (iv)에 의해 $J$는 아래로 유계가 아니므로 $-\infty$는 $J$의 자리이다. 그 $r$가 있으면 $K = r$로 두어 $x < K$일 때 $x \le r$이다. 거꾸로 실수 $K$가 있어 $x \in J$, $x < K$이면 $P(x)$가 참이라 하면, 무한대 (9)의 (i)에 의해 $r < K$인 $r \in J$가 있고, $x \le r$이면 $x < K$이다. 셋째 문장은 열린 문장 "$M < \varphi(x)$"에 쓴다.

(iv) $J$가 최댓값을 갖지 않는 구간이고 $\varphi$가 오른쪽 끝에서 $\infty$로 발산하는데 실수 $L$로 수렴한다고 하자. $\varepsilon = 1$에 대한 $r_1 \in J$와 $M = L + 1$에 대한 $r_2 \in J$를 두고 $x = \max\{r_1, r_2\}$로 두면, 절댓값 (10)에 의해 $x \in J$이고 $r_1 \le x$, $r_2 \le x$이므로 $|\varphi(x) - L| < 1$과 $L + 1 < \varphi(x)$가 함께 성립한다. 그러나 [[absolute-value|절댓값]]의 (7)에 의해 $|\varphi(x) - L| < 1$에서 $\varphi(x) < L + 1$이므로 순서 성질 (1)의 (i)에 의해 모순이다. $-\infty$로 발산하면 $M = L - 1$에 대한 $r_2$로 $\varphi(x) < L - 1$과 $L - 1 < \varphi(x)$가 함께 성립해 같은 모순이 나온다. 왼쪽 끝이면 $x = \min\{r_1, r_2\}$로 같다. 이상적분이 $\infty$로 발산하면 $F$(또는 $G$)가 끝에서 수렴하지 않으므로 이상적분의 정의에 의해 발산한다.

(v) (5)의 증명에서처럼 $J'$ 위에서 $F|_{J'}(x) = K + F_c(x)$이고, [[absolute-value|절댓값]]의 (6)에 의해 $-|K| \le K \le |K|$이다. $F$가 $J$의 오른쪽 끝에서 $\infty$로 발산한다고 하고 실수 $M$을 잡자. "$M + |K| < F(x)$"가 $J$의 오른쪽 끝 가까이에서 성립하므로 그 $r$를 두고 $r' = \max\{r, c\}$로 두면(절댓값 (10)) $r' \in J'$이고, $r' \le x$인 $x \in J'$에서 $M + |K| < K + F_c(x)$이므로 $M \le M + |K| - K < F_c(x)$이다. 거꾸로 $F_c$가 $J'$의 오른쪽 끝에서 $\infty$로 발산하면, 실수 $M$에 대하여 "$M + |K| < F_c(x)$"에 대한 $r \in J'$를 두고, $x \in J$이며 $r \le x$이면 $c \le r \le x$이므로 $x \in J'$이고 $M \le M + |K| + K < F_c(x) + K = F(x)$이다. $-\infty$이면 "$F(x) < M - |K|$"에서 $F_c(x) < M - |K| - K \le M$을, "$F_c(x) < M - |K|$"에서 $F(x) < M - |K| + K \le M$을 얻는다. 왼쪽 끝은 (5)의 증명의 $G|_{J''}(x) = G_c(x) + K'$에 같은 부등식과 $\min\{r, c\}$를 쓴다. $\blacksquare$
:::

## 예시와 반례

:::example[제곱의 역수의 무한대까지의 이상적분]
$f(x) = 1/x^2$로 정한 $f : [1, \infty) \to \mathbb{R}$를 봅니다($x^2$은 [[power-of-a-real-number]]의 거듭제곱이고 $1 \le x$이면 $x \ne 0$입니다). $1 \le s < t$이면 [[order-properties-of-reals]]의 (7)의 (i)에 의해 $s^2 < t^2$이고 (6)의 (ii)에 의해 $1/t^2 < 1/s^2$이므로 $f$는 단조감소이고, (1)의 (iii)에 의해 $[1, \infty)$에서 국소 적분가능합니다.

$G(x) = -1/x$로 정한 $G : [1, \infty) \to \mathbb{R}$는 [[derivative]]의 (1)과 [[derivative-rules|미분 법칙]]의 (5), (1)에 의해 미분가능한 함수이고 $G'(x) = 1/x^2 = f(x)$입니다. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해 $1 \le x$이면
$$
\begin{aligned}
F(x) = \int_1^x f &= G(x) - G(1) \\
&= 1 - \frac{1}{x}
\end{aligned}
$$
입니다. 양수 $\varepsilon$에 대하여 $r = 1 + \varepsilon^{-1}$로 두면 $r \in [1, \infty)$이고, $r \le x$이면 $0 < \varepsilon^{-1} < x$이므로 [[order-properties-of-reals]]의 (6)의 (ii)에 의해 $|F(x) - 1| = x^{-1} < \varepsilon$입니다. 따라서 $f$의 이상적분은 수렴하고 $\int_1^\infty \frac{dx}{x^2} = 1$입니다.
:::

:::counterexample[값이 1 인 상수함수의 이상적분]
값이 $1$인 상수함수 $f : [0, \infty) \to \mathbb{R}$는 연속함수이므로 (1)의 (iii)에 의해 국소 적분가능하고, [[oriented-integral]]의 (4)에 의해 $F(x) = \int_0^x 1\,dt = x$입니다. $F$가 $[0, \infty)$의 오른쪽 끝에서 어떤 실수 $L$로 수렴한다고 하면, $\varepsilon = 1$에 대한 $r \in [0, \infty)$가 있어 $r \le x$이면 $|x - L| < 1$입니다. $x = \max\{r, L + 1\}$로 두면 $0 \le r \le x$이므로 $x \in [0, \infty)$이고 $r \le x$이지만, $L + 1 \le x$이므로 $1 \le x - L = |x - L|$이어서 모순입니다. 따라서 이 이상적분은 발산합니다. 함수가 유계이고 연속이어도 구간이 끝없이 뻗으면 이상적분이 수렴하지 않을 수 있습니다.
:::

## 확인 질문

:::check[0 이상 1 미만의 실수에서 x x 로 정한 함수는 그 정의역의 오른쪽 끝에서 수렴하는가?]
수렴하고, 극한은 $1$입니다. 이 함수를 $\varphi(x) = x x$로 정한 $\varphi : [0, 1) \to \mathbb{R}$라 합시다. (2)의 (i)에 의해 이것은 $\varphi$가 $1$에서 왼쪽에서 $1$로 수렴하는지를 묻는 것과 같습니다. (2)의 (i)에 의해 $1$은 $[0, 1)_{<1}$의 집적점이고, [[one-sided-limit|한쪽 극한]]의 (5)의 (i)에 의해 항등함수는 $1$에서 왼쪽에서 $1$로 수렴하며, (5)의 (ii)에 의해 그 곱 $\varphi$는 $1 \cdot 1 = 1$로 수렴합니다.
:::

:::check[−1 이하인 실수에서 1/x² 로 정한 함수의 이상적분은 수렴하는가? 수렴하면 값은 무엇인가?]
수렴하고 값은 $1$입니다. 이 함수를 $f(x) = 1/x^2$로 정한 $f : (-\infty, -1] \to \mathbb{R}$라 합시다. $s < t \le -1$이면 $0 < -t < -s$이므로 [[order-properties-of-reals]]의 (7)의 (i)에 의해 $t^2 < s^2$이고, (6)의 (ii)에 의해 $1/s^2 < 1/t^2$이어서 $f$는 단조증가이고 국소 적분가능합니다((1)의 (iii)). $H(t) = -1/t$로 정한 $H : (-\infty, -1] \to \mathbb{R}$는 [[derivative-rules|미분 법칙]]의 (5), (1)에 의해 $H'(t) = 1/t^2$이므로, [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해 $x \le -1$이면
$$
\begin{aligned}
G(x) &= \int_x^{-1} f \\
&= H(-1) - H(x) \\
&= 1 + \frac{1}{x}
\end{aligned}
$$
입니다. 양수 $\varepsilon$에 대하여 $r = -1 - \varepsilon^{-1}$로 두면 $r < -1$이므로 $r \in (-\infty, -1]$이고, $x \le r$이면 $x < -\varepsilon^{-1}$, 곧 $0 < \varepsilon^{-1} < -x$이므로 (6)의 (ii)에 의해 $|G(x) - 1| = |x^{-1}| = (-x)^{-1} < \varepsilon$입니다([[absolute-value|절댓값]]의 (1), (9)). 따라서 $G$는 $(-\infty, -1]$의 왼쪽 끝에서 $1$로 수렴하고 $\int_{-\infty}^{-1} \frac{dx}{x^2} = 1$입니다.
:::
