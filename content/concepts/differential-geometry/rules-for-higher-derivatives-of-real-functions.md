---
title: 실함수의 고계 도함수의 규칙
title_en: Rules for Higher Derivatives of Real Functions
aliases: [k번 연속미분가능한 실함수, 구간 위의 k번 연속미분가능, rules for k times continuously differentiable real functions]
kind: theorem
field: differential-geometry
msc: ["26A24", "53A04"]
level: undergrad
summary: "구간 위의 실함수가 k번 연속미분가능하다는 것(k번 미분가능하고 k계 도함수가 연속)을 정하고, 합·상수배·곱·역수·합성·양수의 실수 거듭제곱·역함수가 다시 k번 연속미분가능하다는 것을 k 에 대한 귀납으로 보인다. 도함수가 0 이 되지 않는 연속미분가능한 함수는 순단조라는 것과, 열린구간 위에서는 다변수 해석학 2 의 같은 이름과 같은 말이라는 것을 함께 진술한다."
requires: [interval, real-valued-function, derivative, derivative-rules, chain-rule, differentiable-implies-continuous, continuous-function, continuity-of-sum-and-product, composition-of-continuous-functions, continuously-differentiable, higher-derivative, intermediate-value-theorem, derivative-and-monotonicity, inverse-of-strictly-monotone-function, derivative-of-inverse-function, real-power, k-times-continuously-differentiable, decay-of-fourier-coefficients]
proof: full
sources:
  - ref: lebl-basic-analysis
    loc: "4.1절 The derivative 의 4.1.1절, Proposition 4.1.7 (p.157), Proposition 4.1.8 (p.158); Proposition 4.1.9 (p.159); 4.1.2절 Chain rule 의 Proposition 4.1.10 (p.159); Example 4.1.5 (p.157); 4.1.3절 Exercises 의 Exercise 4.1.8 (p.160); 4.2.5절, Theorem 4.2.11 (p.167); 4.2.6절 Exercises 의 Exercise 4.2.7 (p.169); 4.3.1절 Derivatives of higher orders (p.171); Theorem 4.3.2 (p.172); 4.3.3절 Exercises 의 Exercise 4.3.3 (p.174), Exercise 4.3.10 (p.175); 4.4.1절, Lemma 4.4.1 (p.176); 4.4.2절 Exercises 의 Exercise 4.4.5 (p.179)"
    checked: original
    note: "출처는 4.3.1절(p.171)에서 n 번째 도함수 f^(n) 과 'n times differentiable' 을 정하고, Theorem 4.3.2(p.172)와 4.3절의 연습문제에서 'n continuous derivatives' 를, Exercise 4.3.10(p.175)에서 'n times continuously differentiable' 을 정의 없이 쓴다. 이 항목의 'k번 연속미분가능'은 k번 미분가능하고 k계 도함수가 연속이라는 뜻으로 정한 것이다. (2)의 합·상수배는 Proposition 4.1.7(Linearity), (3)의 곱은 Proposition 4.1.8(Product rule), (4)의 역수는 Proposition 4.1.9(Quotient rule), (5)의 합성은 Proposition 4.1.10(Chain rule)의 한 번 미분의 규칙을 이 항목이 k 에 대한 귀납으로 되풀이한 것이다. (6)의 도함수의 식은 Exercise 4.1.8(p.160)이 정수 지수 n 에 대해 묻는 (f^n)′ = n f^{n−1} f′ 을 양수의 실수 지수로 넓힌 꼴이다. (7)의 첫 문장은 Exercise 4.2.7(p.169)과 같은 발상이다. 출처의 그 연습문제는 열린구간 (a, b) 위에서 미분가능만 가정하고, 같은 절에 Darboux 정리(Theorem 4.2.11, p.167)가 있다. 이 항목은 아무 구간 위에서 도함수의 연속을 가정하고 사잇값 정리로 보인다. (8)의 k = 1 경우는 Lemma 4.4.1(p.176)의 마지막 문장('If f is continuously differentiable and f′ is never zero, then f⁻¹ is continuously differentiable')이고, 일반 k 는 Exercise 4.4.5(p.179)가 열린구간 위의 역함수 정리에 대해 묻는 'f has k continuous derivatives 이면 역함수 g 도 k continuous derivatives' 와 같은 발상이다. 이 항목은 아무 구간 위의 순단조인 전사에 대해 진술한다. 반례 '$1$번 연속미분가능하지만 $2$번 미분가능하지 않은 함수'는 Exercise 4.3.3(p.174)이 |x|³ 으로 묻는 것(f′ 과 f″ 은 있지만 f‴(0) 은 없다)과 같은 발상, 곧 0 의 양쪽에서 식이 다른 함수로 미분의 차수가 떨어지는 것을 보이는 것이다. 확인 질문 '(6)에서 $f$가 $0$이 되는 점이 있으면 $\\sqrt{f}$는 어떻게 되는가?'의 |x| 가 0 에서 미분가능하지 않다는 것은 Example 4.1.5(p.157)이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(단순 주기 곡선의 동치 꼴, 출처의 simple curve 정의 대조)"
updated: 2026-12-16
---

:::statement
구간과 닫힌구간은 [[interval]]의 것이고, 실함수와 그 합 $f + g$, 곱 $fg$, 상수배 $\lambda f$, 몫 $f/g$와 $1/g$, 상수함수, 제한은 [[real-valued-function]]의 것이다. 미분가능, 미분가능한 함수, 도함수는 [[derivative]]의 것이고, 연속과 연속함수는 [[continuous-function]]의 것이며, 연속미분가능은 [[continuously-differentiable]]의 것이다. "$n$번 미분가능", $k$계 도함수 $f^{(k)}$, 무한 번 미분가능은 [[higher-derivative|고계 도함수]]의 것이다. 순증가, 순감소는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이고, 순단조와 역함수는 [[inverse-of-strictly-monotone-function|순단조함수의 역함수]]의 것이다. 양수의 실수 거듭제곱 $a^r$와 $\mathbb{R}_{>0}$은 [[real-power|양수의 실수 거듭제곱]]의 것이다. 아래에서 $I$는 구간이고, $k$, $r$는 $0$ 이상인 정수이다.

**구간 위의 $k$번 연속미분가능.** 실함수 $f : I \to \mathbb{R}$가 **$k$번 연속미분가능하다**($k$ times continuously differentiable)는 것은 정확히 $f$가 $k$번 미분가능하고 $k$계 도함수 $f^{(k)} : I \to \mathbb{R}$가 연속함수일 때이다. $I$가 끝점을 갖는 구간이면 끝점에서의 미분계수도 [[derivative]]의 정의대로 정해지고, $f^{(k)}$의 연속도 끝점에서 묻는다.

다음이 성립한다. 아래에서 $f$, $g : I \to \mathbb{R}$는 실함수이고 $\lambda$는 실수이다.

1. (차수)
   - (i) $f$가 $0$번 연속미분가능한 것은 정확히 $f$가 연속함수일 때이고, $1$번 연속미분가능한 것은 정확히 $f$가 연속미분가능할 때이다.
   - (ii) $f$가 $k + 1$번 연속미분가능한 것은 정확히 $f$가 미분가능한 함수이고 도함수 $f'$이 $k$번 연속미분가능할 때이다. 이때 $0 \le j \le k$인 모든 정수 $j$에서 $(f')^{(j)} = f^{(j+1)}$이다.
   - (iii) $f$가 $k$번 연속미분가능하고 $r \le k$이면 $f$는 $r$번 연속미분가능하다. 이때 $0 \le j \le k$인 모든 정수 $j$에서 $f^{(j)}$는 연속함수이다.
   - (iv) $f$가 무한 번 미분가능한 것은 정확히 $0$ 이상인 모든 정수 $k$에서 $f$가 $k$번 연속미분가능할 때이다.
   - (v) $J$가 구간이고 $J \subseteq I$이며 $f$가 $k$번 연속미분가능하면, 제한 $f|_J$도 $k$번 연속미분가능하고 $0 \le j \le k$인 모든 $j$에서 $(f|_J)^{(j)} = f^{(j)}|_J$이다.
2. (상수배, 합, 일차함수) $f$와 $g$가 $k$번 연속미분가능하면 $\lambda f$와 $f + g$도 $k$번 연속미분가능하다. 실수 $m$, $c$에 대하여 $h(x) = mx + c$로 정한 함수 $h : I \to \mathbb{R}$는 모든 $k$에서 $k$번 연속미분가능하다. 특히 $I$ 위의 상수함수는 모든 $k$에서 $k$번 연속미분가능하다.
3. (곱) $f$와 $g$가 $k$번 연속미분가능하면 $fg$도 $k$번 연속미분가능하다.
4. (역수와 몫) $I$의 모든 원소 $x$에서 $g(x) \ne 0$이고 $g$가 $k$번 연속미분가능하면, $1/g : I \to \mathbb{R}$는 $k$번 연속미분가능하다. 여기에 더해 $f$가 $k$번 연속미분가능하면 $f/g : I \to \mathbb{R}$도 $k$번 연속미분가능하다.
5. (합성) $I_1$, $I_2$가 구간이고 $u : I_1 \to I_2$, $w : I_2 \to \mathbb{R}$라 하자. $I_2 \subseteq \mathbb{R}$이므로 $u$는 $I_1$ 위의 실함수이기도 하고, $u$의 $k$번 연속미분가능은 이 실함수로서의 것이다. $u$와 $w$가 $k$번 연속미분가능하면 합성 $w \circ u : I_1 \to \mathbb{R}$는 $k$번 연속미분가능하다. $u$가 $I_1$ 위의 실함수이고 모든 $x \in I_1$에서 $u(x) \in I_2$이면 [[chain-rule]]의 (3)에서처럼 $u$를 $u : I_1 \to I_2$로 선언해 $w \circ u$를 정하고 앞 문장을 쓴다.
6. (양수의 실수 거듭제곱) $I$의 모든 원소 $x$에서 $0 < f(x)$이고 $f$가 $k$번 연속미분가능하며 $s$가 실수라 하자. 그러면 $x$에서의 값이 $f(x)^s$인 함수 $I \to \mathbb{R}$는 $k$번 연속미분가능하다. $1 \le k$이면 이 함수의 $x$에서의 미분계수는 $s\,f(x)^{s-1} f'(x)$이다. 특히 $x$에서의 값이 $\sqrt{f(x)}$인 함수는 $k$번 연속미분가능하고, $1 \le k$이면 그 $x$에서의 미분계수는 $f'(x)\,\bigl(2\sqrt{f(x)}\bigr)^{-1}$이다.
7. (도함수가 $0$이 되지 않는 함수) $f$가 연속미분가능하고 $I$의 모든 원소 $x$에서 $f'(x) \ne 0$이라 하자. 그러면 모든 $x \in I$에서 $0 < f'(x)$이거나 모든 $x \in I$에서 $f'(x) < 0$이다. 앞의 경우 $f$는 순증가이고 뒤의 경우 순감소이다. 어느 경우든 $f(I)$는 구간이고, $f$를 $f : I \to f(I)$로 보면 전단사이다.
8. (역함수) $1 \le k$라 하자. $I$, $J$가 구간이고 $f : I \to J$가 순단조인 전사이며, $f$를 $I$ 위의 실함수로 본 것이 $k$번 연속미분가능하고 모든 $x \in I$에서 $f'(x) \ne 0$이라 하자. 그러면 $f$의 역함수 $g : J \to I$를 $J$ 위의 실함수로 본 것은 $k$번 연속미분가능하고 $g' = 1/(f' \circ g)$이다.
9. (같은 이름의 다른 정의와의 일치)
   - (i) $I$가 구간이고 $\mathbb{R}$의 열린집합이라 하자. 옮긴 집합 $U_I \subseteq \mathbb{R}^1$과 $f$를 옮긴 함수 $\hat{f} : U_I \to \mathbb{R}$를 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (4)의 것이라 하면, $f$가 이 항목의 뜻으로 $k$번 연속미분가능한 것은 정확히 $\hat{f}$가 그 항목의 뜻으로 $k$번 연속미분가능할 때이다.
   - (ii) $1 \le k$이고 $F : \mathbb{R} \to \mathbb{C}$라 하자. $F$가 [[decay-of-fourier-coefficients|푸리에 계수의 감소]]의 뜻으로 $k$번 연속미분가능한 것은 정확히 실함수 $\operatorname{Re} F$와 $\operatorname{Im} F : \mathbb{R} \to \mathbb{R}$가 둘 다 이 항목의 뜻으로 $k$번 연속미분가능할 때이다.
:::

:::english
Intervals, real functions and their operations, differentiability, derivatives, continuity, continuous differentiability, $n$ times differentiability, the $k$th derivative $f^{(k)}$ and infinite differentiability are as in the earlier entries. $I$ is an interval, and $k$, $r$ are nonnegative integers.

**$k$ times continuously differentiable on an interval.** A real function $f : I \to \mathbb{R}$ is **$k$ times continuously differentiable** if $f$ is $k$ times differentiable and the $k$th derivative $f^{(k)} : I \to \mathbb{R}$ is continuous. At endpoints of $I$ the derivatives and the continuity are taken in $I$.

The following hold, where $f$, $g : I \to \mathbb{R}$ and $\lambda$ is a real number.

1. (Order) (i) $f$ is $0$ times continuously differentiable iff it is continuous, and $1$ time iff it is continuously differentiable. (ii) $f$ is $k + 1$ times continuously differentiable iff $f$ is differentiable and $f'$ is $k$ times continuously differentiable; then $(f')^{(j)} = f^{(j+1)}$ for $0 \le j \le k$. (iii) If $f$ is $k$ times continuously differentiable and $r \le k$, it is $r$ times continuously differentiable, and every $f^{(j)}$, $0 \le j \le k$, is continuous. (iv) $f$ is infinitely differentiable iff it is $k$ times continuously differentiable for every $k$. (v) Restrictions to subintervals keep the property, with $(f|_J)^{(j)} = f^{(j)}|_J$.
2. (Multiples, sums, affine functions) If $f$, $g$ are $k$ times continuously differentiable, so are $\lambda f$ and $f + g$. The function $mx + c$ is $k$ times continuously differentiable for every $k$; so are constant functions.
3. (Products) If $f$, $g$ are $k$ times continuously differentiable, so is $fg$.
4. (Reciprocals and quotients) If $g$ never vanishes and is $k$ times continuously differentiable, so is $1/g$; if moreover $f$ is, so is $f/g$.
5. (Composition) If $u : I_1 \to I_2$ and $w : I_2 \to \mathbb{R}$ are $k$ times continuously differentiable ($I_1$, $I_2$ intervals), so is $w \circ u$.
6. (Real powers of positive functions) If $f > 0$ on $I$ is $k$ times continuously differentiable and $s$ is real, then the function with value $f(x)^s$ at $x$ is $k$ times continuously differentiable, with derivative $s f(x)^{s-1} f'(x)$ when $k \ge 1$. In particular $\sqrt{f}$ is, with derivative $f'/(2\sqrt{f})$.
7. (Nonvanishing derivative) If $f$ is continuously differentiable and $f'$ never vanishes, then either $f' > 0$ on $I$ and $f$ is strictly increasing, or $f' < 0$ on $I$ and $f$ is strictly decreasing; in both cases $f(I)$ is an interval and $f : I \to f(I)$ is a bijection.
8. (Inverse functions) Let $k \ge 1$. If $f : I \to J$ is a strictly monotone surjection between intervals which is $k$ times continuously differentiable with $f'$ never zero, then its inverse $g : J \to I$ is $k$ times continuously differentiable and $g' = 1/(f' \circ g)$.
9. (Agreement) (i) On an open interval, this notion agrees with that of the entry on $k$ times continuously differentiable functions on open subsets of $\mathbb{R}^n$, via its (4). (ii) For $k \ge 1$, $F : \mathbb{R} \to \mathbb{C}$ is $k$ times continuously differentiable in the sense of the entry on decay of Fourier coefficients iff $\operatorname{Re} F$ and $\operatorname{Im} F$ are $k$ times continuously differentiable in this sense.
:::

## 직관

한 번 미분하는 규칙(곱의 법칙, 연쇄 법칙, 역함수의 미분)을 보면 결과의 도함수는 다시 "원래 함수들과 그 도함수들"의 곱과 합성으로 적힙니다. 예를 들어 $(fg)' = f'g + fg'$의 오른쪽에는 $f$, $g$와 한 번 미분한 $f'$, $g'$만 나옵니다. 그래서 $f$와 $g$를 $k + 1$번 미분할 수 있으면 오른쪽을 $k$번 미분할 수 있고, $fg$는 $k + 1$번 미분할 수 있습니다. 이 항목의 증명은 모두 이 한 걸음을 $k$에 대한 귀납으로 되풀이한 것입니다. $k$계 도함수의 식(라이프니츠 공식 같은 것)을 직접 적을 필요는 없습니다.

곡선을 다룰 때는 닫힌구간이나 $\mathbb{R}$ 전체 위의 함수가 필요합니다. 다변수 해석학 2 의 같은 이름은 $\mathbb{R}^n$의 열린집합 위에서 정의되어 있어서 닫힌구간 위의 함수에는 바로 쓸 수 없으므로, 이 항목이 구간 위의 정의와 계산 규칙을 따로 모읍니다. 둘이 겹치는 열린구간에서는 (9)가 두 정의가 같은 말이라고 말합니다.

## 증명

:::idea
(1)은 [[higher-derivative|고계 도함수]]의 (2), (4), (7)을 옮겨 적은 것이다. (3)–(6)과 (8)은 모두 $k$에 대한 귀납이고, 귀납의 한 걸음은 (1)의 (ii) "$k + 1$번 연속미분가능 = 미분가능하고 도함수가 $k$번 연속미분가능"이다. 도함수를 한 번 미분의 규칙으로 적은 뒤, 그 식의 각 조각이 $k$번 연속미분가능하다는 것을 귀납 가정과 앞 번호로 보인다.
:::

:::hint
곱 $fg$에서 $(fg)' = fg' + f'g$이다. $f$, $g$가 $k + 1$번 연속미분가능하면 (1)의 (ii), (iii)으로 $f$, $g$, $f'$, $g'$이 모두 $k$번 연속미분가능하다.
:::

:::proof
"고계 (n)"은 [[higher-derivative|고계 도함수]]의 번호이다.

**(1).** (i) [[higher-derivative|고계 도함수]]의 정의에 의해 $f$는 언제나 $0$번 미분가능하고 고계 (1)에 의해 $f^{(0)} = f$이므로, $0$번 연속미분가능한 것은 정확히 $f$가 연속함수일 때이다. 고계 (1)에 의해 $f$가 $1$번 미분가능한 것은 정확히 $f$가 미분가능한 함수일 때이고 그때 $f^{(1)} = f'$이므로, $1$번 연속미분가능한 것은 정확히 $f$가 미분가능하고 $f'$이 연속함수일 때, 곧 [[continuously-differentiable|연속미분가능한 함수]]의 정의에 의해 $f$가 연속미분가능할 때이다.

(ii) $f$가 $k + 1$번 연속미분가능하다고 하자. $1 \le k + 1$이므로 고계 (2)에 의해 $f$는 $1$번 미분가능하고, 고계 (1)에 의해 미분가능한 함수이다. 고계 (4)를 $n = k$로 쓰면 $f'$은 $k$번 미분가능하고 $0 \le j \le k$에서 $(f')^{(j)} = f^{(j+1)}$이다. 특히 $(f')^{(k)} = f^{(k+1)}$은 연속함수이므로 $f'$은 $k$번 연속미분가능하다. 거꾸로 $f$가 미분가능한 함수이고 $f'$이 $k$번 연속미분가능하면, 고계 (4)에 의해 $f$는 $k + 1$번 미분가능하고 $f^{(k+1)} = (f')^{(k)}$은 연속함수이다.

(iii) $1 \le k$이고 $f$가 $k$번 연속미분가능하면, 고계 (2)에 의해 $f$는 $k - 1$번 미분가능하고, 고계 (7)을 $n = k$로 쓰면 $f^{(k-1)}$은 연속함수이므로 $f$는 $k - 1$번 연속미분가능하다. 이것을 $k$, $k - 1$, $\dots$, $r + 1$에 차례로 쓰면 $f$는 $r$번 연속미분가능하다. $j < k$인 $f^{(j)}$는 고계 (7)에 의해, $f^{(k)}$는 정의에 의해 연속함수이다.

(iv) $f$가 무한 번 미분가능하면 각 $k$에서 $f$는 $k + 1$번 미분가능하므로, 고계 (2)에 의해 $k$번 미분가능하고 고계 (7)을 $n = k + 1$로 쓰면 $f^{(k)}$는 연속함수이다. 거꾸로 모든 $k$에서 $f$가 $k$번 연속미분가능하면 모든 $k$에서 $k$번 미분가능하므로 무한 번 미분가능하다.

(v) 고계 (5)에 의해 $f|_J$는 $k$번 미분가능하고 $(f|_J)^{(j)} = f^{(j)}|_J$이다. $f^{(k)}$가 연속함수이므로 [[continuous-function|연속함수]]의 (5)에 의해 그 제한 $f^{(k)}|_J$도 연속함수이다.

**(2).** 고계 (6)에 의해 $\lambda f$와 $f + g$는 $k$번 미분가능하고 $(\lambda f)^{(k)} = \lambda f^{(k)}$, $(f + g)^{(k)} = f^{(k)} + g^{(k)}$이다. [[continuity-of-sum-and-product|연속함수의 합과 곱]]의 (3)에 의해 두 함수는 연속함수이다. 일차함수 $h$에 대해서는 "모든 $m$, $c$에서 $h$가 $k$번 연속미분가능하다"를 $k$에 대한 귀납으로 보인다. [[continuously-differentiable|연속미분가능한 함수]]의 (4)에 의해 $h$는 연속미분가능하므로 연속함수이고(같은 항목 (1)), $k = 0$이 성립한다. $k$에서 성립한다고 하자. 같은 (4)에 의해 $h$는 미분가능하고 $h'$은 값이 $m$인 상수함수, 곧 $0x + m$ 꼴의 함수이다. 귀납 가정에 의해 $h'$은 $k$번 연속미분가능하므로 (1)의 (ii)에 의해 $h$는 $k + 1$번 연속미분가능하다. 상수함수는 $m = 0$인 경우이다.

**(3).** "$I$ 위의 $k$번 연속미분가능한 모든 $f$, $g$에서 $fg$가 $k$번 연속미분가능하다"를 $k$에 대한 귀납으로 보인다. $k = 0$이면 [[continuity-of-sum-and-product|연속함수의 합과 곱]]의 (3)이다. $k$에서 성립한다고 하고 $f$, $g$가 $k + 1$번 연속미분가능하다고 하자. (1)의 (ii)에 의해 $f$, $g$는 미분가능한 함수이고 $f'$, $g'$은 $k$번 연속미분가능하며, (1)의 (iii)에 의해 $f$, $g$도 $k$번 연속미분가능하다. [[derivative-rules|미분법의 기본 규칙]]의 (6)에 의해 $fg$는 미분가능한 함수이고 $(fg)' = fg' + f'g$이다. 귀납 가정에 의해 $fg'$과 $f'g$는 $k$번 연속미분가능하고, (2)에 의해 그 합 $(fg)'$도 그렇다. (1)의 (ii)에 의해 $fg$는 $k + 1$번 연속미분가능하다.

**(4).** "$I$ 위에서 $0$이 되지 않는 $k$번 연속미분가능한 모든 $g$에서 $1/g$가 $k$번 연속미분가능하다"를 $k$에 대한 귀납으로 보인다. [[real-valued-function|실함수]]의 (5)에 의해 $1/g$의 정의역은 $I$이다. $k = 0$이면 [[continuity-of-sum-and-product|연속함수의 합과 곱]]의 (3)이다. $k$에서 성립한다고 하고 $g$가 $k + 1$번 연속미분가능하다고 하자. [[derivative-rules|미분법의 기본 규칙]]의 (6)에 의해 $1/g$는 미분가능한 함수이고 모든 $x \in I$에서
$$
\begin{aligned}
(1/g)'(x) &= -g'(x)\,\bigl(g(x)^2\bigr)^{-1} \\
&= (-1)\,g'(x)\,g(x)^{-1}\,g(x)^{-1}
\end{aligned}
$$
이므로 $(1/g)' = (-1)\bigl(g' \cdot ((1/g)(1/g))\bigr)$이다. (1)의 (ii), (iii)에 의해 $g'$과 $g$는 $k$번 연속미분가능하고, 귀납 가정에 의해 $1/g$도 그렇다. (3)과 (2)에 의해 $(1/g)'$은 $k$번 연속미분가능하고, (1)의 (ii)에 의해 $1/g$는 $k + 1$번 연속미분가능하다. 몫은 모든 $x \in I$에서 $(f/g)(x) = f(x)\,g(x)^{-1} = (f \cdot (1/g))(x)$이므로 $f/g = f \cdot (1/g)$이고 (3)에 의해 $k$번 연속미분가능하다.

**(5).** "모든 구간 $I_1$, $I_2$와 $k$번 연속미분가능한 모든 $u : I_1 \to I_2$, $w : I_2 \to \mathbb{R}$에서 $w \circ u$가 $k$번 연속미분가능하다"를 $k$에 대한 귀납으로 보인다. $k = 0$이면 [[composition-of-continuous-functions|연속함수의 합성]]의 (2)이다. $k$에서 성립한다고 하고 $u$, $w$가 $k + 1$번 연속미분가능하다고 하자. (1)의 (ii)에 의해 $u$, $w$는 미분가능한 함수이고 $u'$, $w'$은 $k$번 연속미분가능하며, (1)의 (iii)에 의해 $u$는 $k$번 연속미분가능하다. [[chain-rule|연쇄 법칙]]의 (2)에 의해 $w \circ u$는 미분가능한 함수이고 $(w \circ u)' = (w' \circ u)\,u'$이다. 귀납 가정을 $u : I_1 \to I_2$와 $w' : I_2 \to \mathbb{R}$에 쓰면 $w' \circ u$는 $k$번 연속미분가능하고, (3)에 의해 곱 $(w' \circ u)\,u'$도 그렇다. (1)의 (ii)에 의해 $w \circ u$는 $k + 1$번 연속미분가능하다.

**(6).** $\mathbb{R}_{>0} = \{y \in \mathbb{R} : 0 < y\}$는 [[interval]]의 (2)에 의해 구간이다. 실수 $s$마다 $v_s(y) = y^s$로 정한 함수 $v_s : \mathbb{R}_{>0} \to \mathbb{R}$를 생각한다(글자 $v_s$는 이 증명 안에서만 쓴다). 먼저 "모든 실수 $s$에서 $v_s$가 $k$번 연속미분가능하다"를 $k$에 대한 귀납으로 보인다. [[real-power|양수의 실수 거듭제곱]]의 (7)의 (ii)에 의해 $v_s$는 미분가능한 함수이고 모든 $y \in \mathbb{R}_{>0}$에서 $v_s'(y) = s\,y^{s-1}$, 곧 $v_s' = s\,v_{s-1}$이다. [[differentiable-implies-continuous|미분가능하면 연속이다]]의 (2)에 의해 $v_s$는 연속함수이므로 $k = 0$이 성립한다. $k$에서 성립하면 $v_{s-1}$이 $k$번 연속미분가능하므로 (2)에 의해 $v_s' = s\,v_{s-1}$도 그렇고, (1)의 (ii)에 의해 $v_s$는 $k + 1$번 연속미분가능하다.

이제 모든 $x \in I$에서 $f(x) \in \mathbb{R}_{>0}$이므로 $f$를 $f : I \to \mathbb{R}_{>0}$로 선언하면, $x$에서의 값이 $f(x)^s$인 함수는 $v_s \circ f$이고 (5)에 의해 $k$번 연속미분가능하다. $1 \le k$이면 $f$는 미분가능한 함수이고 [[chain-rule|연쇄 법칙]]의 (2), (3)에 의해 $(v_s \circ f)'(x) = v_s'(f(x))\,f'(x) = s\,f(x)^{s-1} f'(x)$이다. 마지막으로 [[real-power|양수의 실수 거듭제곱]]의 (3)에 의해 양수 $a$에서 $a^{1/2} = \sqrt{a}$이므로 $x$에서의 값이 $\sqrt{f(x)}$인 함수는 $s = 1/2$인 경우이다. 같은 항목의 (4)의 (ii)에 의해 $a^{-1/2} = (a^{1/2})^{-1} = (\sqrt{a})^{-1}$이므로 그 미분계수는 $\tfrac{1}{2}\,f(x)^{-1/2} f'(x) = f'(x)\,\bigl(2\sqrt{f(x)}\bigr)^{-1}$이다.

**(7).** (1)의 (i)에 의해 $f'$은 연속함수이다. $f'(x_1) < 0 < f'(x_2)$인 $x_1$, $x_2 \in I$가 있다고 하자. $f'(x_1) \ne f'(x_2)$이므로 $x_1 \ne x_2$이고, 둘 가운데 작은 것을 $a$, 큰 것을 $b$라 하면 [[interval]]의 (4)에 의해 $[a, b] \subseteq I$이다. $f'$은 $[a, b]$에서 연속이고 $f'(a)$, $f'(b)$ 가운데 하나는 음수, 다른 하나는 양수이므로, [[intermediate-value-theorem|사잇값 정리]]의 (3)과 (1)을 $g$ 자리에 $f'$, $y = 0$을 두고 쓰면 $f'(c) = 0$인 $c \in (a, b)$가 있다. 이것은 가정에 어긋난다. 따라서 그런 $x_1$, $x_2$는 없고, $f'$의 값은 모두 $0$이 아니므로 모두 양수이거나 모두 음수이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 앞의 경우 $f$는 순증가이고 뒤의 경우 순감소이다. $f$는 연속미분가능하므로 연속함수이고([[continuously-differentiable|연속미분가능한 함수]]의 (1)), [[inverse-of-strictly-monotone-function|순단조함수의 역함수]]의 (4)에 의해 $f(I)$는 구간이며, 같은 항목의 (2)에 의해 $f : I \to f(I)$는 전단사이다.

**(8).** $1 \le k$에 대한 귀납으로 보인다. 귀납할 명제는 "구간 $I$, $J$와 위의 가정을 만족하는 모든 $f : I \to J$에서 $g$가 $k$번 연속미분가능하다"이다. $k = 1$이면 (1)의 (i)에 의해 $f$는 연속미분가능하고, [[derivative-of-inverse-function|역함수의 미분]]의 (2)에 의해 $g$는 미분가능한 함수이며 $g' = 1/(f' \circ g)$이고 연속미분가능하다. (1)의 (i)에 의해 $g$는 $1$번 연속미분가능하다. $k$에서 성립한다고 하고 $f$가 $k + 1$번 연속미분가능하다고 하자. (1)의 (iii)에 의해 $f$는 $k$번 연속미분가능하므로 귀납 가정에 의해 $g$는 $k$번 연속미분가능하다. (1)의 (ii)에 의해 $f'$은 $k$번 연속미분가능하다. $g : J \to I$와 $f' : I \to \mathbb{R}$에 (5)를 쓰면 $f' \circ g$는 $k$번 연속미분가능하고, 그 값은 모두 $0$이 아니므로 (4)에 의해 $1/(f' \circ g)$도 그렇다. 역함수의 미분 (2)에 의해 $g$는 미분가능한 함수이고 $g' = 1/(f' \circ g)$이므로 $g'$은 $k$번 연속미분가능하고, (1)의 (ii)에 의해 $g$는 $k + 1$번 연속미분가능하다.

**(9).** (i) $I$가 구간이고 열린집합이면 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (4)에 의해 $\hat{f}$가 $k$번 연속미분가능한 것은 정확히 $f$가 $k$번 미분가능하고 $f^{(k)}$가 연속함수일 때이며, 이것이 이 항목의 정의이다. (ii) [[decay-of-fourier-coefficients|푸리에 계수의 감소]]의 정의에 의해 $F$가 $k$번 연속미분가능한 것은 정확히 $\operatorname{Re} F$와 $\operatorname{Im} F$가 둘 다 $k$번 미분가능하고 $k$계 도함수가 연속함수일 때이고, 이것은 둘 다 이 항목의 뜻으로 $k$번 연속미분가능하다는 것과 같은 말이다. $\blacksquare$
:::

## 예시와 반례

:::example[$x \sqrt{x^2 + 1}$]
$f(x) = x^2 + 1$로 정한 $f : \mathbb{R} \to \mathbb{R}$는 모든 $x$에서 $0 < f(x)$이다. $x$에서의 값이 $x$인 함수는 (2)에 의해 모든 $k$에서 $k$번 연속미분가능하고, (3)과 (2)에 의해 $f$도 그렇다. (6)에 의해 $x$에서의 값이 $\sqrt{x^2 + 1}$인 함수도 모든 $k$에서 $k$번 연속미분가능하고, (3)에 의해 $x\sqrt{x^2 + 1}$도 그렇다. 그 도함수는 곱의 법칙과 (6)의 식으로
$$
\begin{aligned}
&\sqrt{x^2 + 1} + x \cdot \frac{2x}{2\sqrt{x^2 + 1}} \\
&\quad = \frac{2x^2 + 1}{\sqrt{x^2 + 1}}
\end{aligned}
$$
이다.
:::

:::counterexample[$1$번 연속미분가능하지만 $2$번 미분가능하지 않은 함수]
$f(x) = x|x|$로 정한 $f : \mathbb{R} \to \mathbb{R}$는 $x \ge 0$에서 $x^2$, $x < 0$에서 $-x^2$이다. $f$는 미분가능하고 모든 $x$에서 $f'(x) = 2|x|$이다($x = 0$에서는 $h \ne 0$일 때 $|f(h) - f(0)|/|h| = |h|$에서 $f'(0) = 0$). $f'$은 연속이므로 $f$는 $1$번 연속미분가능하다. 그러나 $f'$은 $0$에서 미분가능하지 않으므로 $f$는 $2$번 미분가능하지 않고, 따라서 $2$번 연속미분가능하지 않다. 무한 번 미분가능한 두 함수 $x^2$과 $-x^2$을 $0$의 양쪽에서 이어 붙이기만 해도 연속미분가능의 차수가 떨어질 수 있다. 이 항목의 규칙은 합, 곱, 합성, 역함수로 만든 함수에 대한 것이고, 구간을 나누어 조각마다 다른 식으로 정한 함수에는 그대로 쓸 수 없다.
:::

## 확인 질문

:::check[$k = 0$일 때 (8)이 성립하지 않는 까닭은?]
$k = 0$이면 $f$는 연속이기만 하고 $f'$이 없을 수 있어서 가정 "$f'(x) \ne 0$"이 뜻을 갖지 않는다. 그래서 (8)은 $1 \le k$에서만 진술한다. 연속이고 순단조인 전사의 역함수가 연속이라는 것은 [[inverse-of-strictly-monotone-function|순단조함수의 역함수]]의 (3)이 따로 말한다.
:::

:::check[(6)에서 $f$가 $0$이 되는 점이 있으면 $\sqrt{f}$는 어떻게 되는가?]
(6)은 $0 < f(x)$를 가정한다. 예를 들어 $f(x) = x^2$이면 $\sqrt{f(x)} = |x|$이고, 이 함수는 $0$에서 미분가능하지 않다. $f$는 모든 $k$에서 $k$번 연속미분가능하지만 $\sqrt{f}$는 $1$번 연속미분가능하지 않으므로, 가정을 빼면 (6)은 거짓이 된다.
:::
