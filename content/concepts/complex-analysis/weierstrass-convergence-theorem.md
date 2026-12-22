---
title: 정칙함수열의 바이어슈트라스 정리
title_en: Weierstrass Convergence Theorem for Holomorphic Functions
aliases: [정칙함수열의 극한, 정칙함수의 국소적으로 고른 극한, "Weierstrass theorem on sequences of holomorphic functions"]
kind: theorem
field: complex-analysis
msc: ["30A99", "40A30"]
level: undergrad
summary: "정칙함수의 열이 국소적으로 고르게 수렴하면 그 극한도 정칙함수이고, 도함수의 열과 모든 고계 도함수의 열이 극한의 도함수로 국소적으로 고르게 수렴한다. 삼각형 둘레의 적분이 극한으로 넘어가는 것과 모레라 정리로 정칙성을, 원판 위의 코시 부등식으로 도함수의 수렴을 얻는다."
requires: [open-set-in-metric-space, complex-derivative, higher-complex-derivatives, pointwise-convergence, locally-uniform-convergence, holomorphic-derivatives-and-cauchy-estimates, closed-triangle, uniform-convergence, length-of-path-and-ml-inequality, limit-laws-for-complex-sequences, goursat-theorem, morera-theorem, complex-triangle-inequality, complex-derivative-rules, real-power, chain-rule, derivative]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "3.4.2 소절 Convergence of sequences of holomorphic functions, Theorem 3.4.5 와 그 증명, 앞뒤 문단, pp.84–85; Exercise 3.4.5 와 3.4.7, p.85; 5.4.3 소절 Exercise 5.4.20, p.144"
    checked: original
    note: "출처 Theorem 3.4.5 는 정칙함수열이 콤팩트 부분집합 위에서 고르게 수렴하면 극한이 정칙이고 모든 ℓ 에서 ℓ계 도함수의 열이 극한의 ℓ계 도함수로 같은 뜻으로 수렴한다고 진술한다. 콤팩트 집합 위의 수렴과 국소적으로 고른 수렴이 같은 말이라는 것은 '국소적으로 고른 수렴' 항목의 (2)이므로 진술은 같다. 증명은 다르다. 출처는 닫힌 원판의 둘레에서 코시 공식의 적분 안으로 극한을 넘겨 f 가 그 원판에서 코시 변환과 같다는 것으로 정칙을 얻고, 여기서는 삼각형 둘레의 적분과 모레라 정리를 쓴다. 도함수는 출처가 콤팩트 K 를 경계까지의 거리의 반만큼 부풀린 K′ 와 모든 ℓ 의 코시 부등식을 한꺼번에 쓰고, 여기서는 점마다의 원판을 반으로 줄이며 한 번씩 미분하는 귀납을 쓴다. 출처에는 이 정리의 이름이 붙어 있지 않다. (2)의 증명에서 쓰는, 부풀린 집합에서의 크기로 도함수를 누르는 부등식은 출처 Exercise 3.4.5(p.85)에도 있다. 반례 '실함수에서는 극한이 미분가능하지 않을 수 있다'는 출처가 정리 앞에서 드는 예 |x|^{1+1/n} → |x| (p.84)와 극한이 같고 같은 결론을 보인다. 실수 위에서 고르게 수렴하는데 도함수가 수렴하지 않는 열은 출처 Exercise 3.4.7(p.85)의 sin(nz)/n 에도 있다. 출처 Exercise 5.4.20(p.144)은 실수 위의 콤팩트 집합에서는 고르게 수렴하지만 복소수를 넣으면 0 둘레의 어떤 원판에서도 고르게 수렴하지 않는 유리함수의 열을 묻는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$\mathbb{C}$의 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이고, 정칙함수와 도함수는 [[complex-derivative|복소 미분]], $k$계 도함수 $f^{(k)}$는 [[higher-complex-derivatives|고계 복소 도함수]]의 것이다. 사상의 열은 [[pointwise-convergence|사상의 열과 점별 수렴]], 국소적으로 고른 수렴은 [[locally-uniform-convergence|국소적으로 고른 수렴]]의 것이다.

$G$를 $(\mathbb{C}, d)$의 열린집합, $(f_n)$을 $G$에서 $\mathbb{C}$로의 사상의 열이라 하고, 모든 $f_n$이 정칙함수이며 $(f_n)$이 $f : G \to \mathbb{C}$로 국소적으로 고르게 수렴한다고 하자. 그러면 다음이 성립한다.

1. (극한은 정칙) $f$는 정칙함수이다.
2. (도함수의 열) $n$번째 항이 $f_n'$인 사상의 열은 $f'$으로 국소적으로 고르게 수렴한다. 특히 $G$의 모든 $z$에서 $f'(z) = \lim_{n \to \infty} f_n'(z)$이다.
3. (고계 도함수의 열) $0$ 이상인 모든 정수 $k$에서, $n$번째 항이 $f_n^{(k)}$인 사상의 열은 $f^{(k)}$로 국소적으로 고르게 수렴한다. 여기서 $f_n^{(k)}$와 $f^{(k)}$는 [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (1)에 의해 있다.
:::

:::english
Open sets of $\mathbb{C}$ are those of the entry on open sets in a metric space, in $(\mathbb{C}, d)$; holomorphic functions and derivatives are those of the entry on the complex derivative, and $k$th derivatives $f^{(k)}$ those of the entry on higher complex derivatives. Sequences of maps are those of the entry on pointwise convergence, and locally uniform convergence is that of the entry on locally uniform convergence.

Let $G$ be an open set of $(\mathbb{C}, d)$ and $(f_n)$ a sequence of maps from $G$ to $\mathbb{C}$, and suppose that all $f_n$ are holomorphic functions and $(f_n)$ converges locally uniformly to $f : G \to \mathbb{C}$. Then the following hold.

1. (The limit is holomorphic) $f$ is a holomorphic function.
2. (The sequence of derivatives) The sequence of maps whose $n$th term is $f_n'$ converges locally uniformly to $f'$. In particular $f'(z) = \lim_{n \to \infty} f_n'(z)$ for every $z$ in $G$.
3. (The sequences of higher derivatives) For every integer $k$ at least $0$, the sequence of maps whose $n$th term is $f_n^{(k)}$ converges locally uniformly to $f^{(k)}$. Here $f_n^{(k)}$ and $f^{(k)}$ exist by (1) of the entry on higher derivatives of holomorphic functions and Cauchy estimates.
:::

## 직관

실함수에서는 고른 수렴이 미분을 거의 도와주지 않습니다. 함수의 값이 가까워도 그래프가 촘촘하게 흔들리면 기울기는 전혀 가깝지 않을 수 있고, 뾰족한 점이 없는 함수들의 고른 극한에 뾰족한 점이 생길 수도 있습니다.

정칙함수는 다릅니다. 모레라 정리에 의해 정칙인지는 적분으로 알 수 있고, 적분은 고른 수렴에서 극한으로 잘 넘어갑니다. 또 코시 부등식에 의해 한 점에서의 도함수의 크기는 그 둘레 원판에서의 함수의 크기로 눌립니다. 그래서 $f_n - f$가 원판에서 작으면 $f_n' - f'$도 조금 작은 원판에서 작습니다.

증명에서 가정이 쓰이는 곳은 두 군데입니다. 국소적으로 고른 수렴은 닫힌 삼각형의 둘레에서 적분의 극한을 바꿀 때와 원판 위에서 $|f_n - f|$를 한 수로 누를 때 쓰입니다. $f_n$이 정칙이라는 것은 $f_n$의 삼각형 둘레의 적분이 $0$이라는 것과, $f_n - f$에 코시 부등식을 쓸 수 있다는 것에 쓰입니다.

## 증명

"국소 (n)"은 [[locally-uniform-convergence|국소적으로 고른 수렴]], "코시 (n)"은 [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 번호입니다.

:::idea
닫힌 삼각형은 콤팩트이므로 그 위에서는 $(f_n)$이 고르게 수렴한다. 그래서 $f$의 둘레 적분은 $0$들의 극한이고, 모레라 정리가 (1)을 준다. (2)는 $f_n - f$에 반지름을 반으로 줄인 원판의 코시 부등식을 쓴다.
:::

:::hint
$z \in B(a, r/2)$이면 $B(z, r/2) \subseteq B(a, r)$입니다.
:::

:::proof
**1의 증명.** [[complex-derivative|복소 미분]]의 (3)에 의해 모든 $f_n$은 연속이므로 국소 (3)에 의해 $f$는 연속이다. $a$, $b$, $c$가 복소수이고 $\Delta = \Delta(a, b, c) \subseteq G$라 하자. [[closed-triangle|닫힌 삼각형]]의 (3)에 의해 $\Delta$는 $\mathbb{C}$의 콤팩트 부분집합이므로 국소 (2)에 의해 $(f_n)$은 $\Delta$ 위에서 $f|_\Delta$로 고르게 수렴한다. 둘레 경로열 $\partial\Delta$의 세 선분 경로 $\sigma_{a,b}$, $\sigma_{b,c}$, $\sigma_{c,a}$의 상은 [[closed-triangle|닫힌 삼각형]]의 (2)에 의해 $\Delta$의 부분집합이고, [[uniform-convergence|고른 수렴]]의 (6)에 의해 $(f_n)$은 그 상 위에서도 고르게 수렴한다. [[length-of-path-and-ml-inequality|경로의 길이와 적분의 어림]]의 (3)을 세 선분 경로에 쓰면 각 선분 경로 위의 $f_n$의 적분의 열은 $f$의 적분으로 수렴한다. 세 복소수열을 더하면 [[limit-laws-for-complex-sequences|복소수열의 극한 법칙]]의 (1)에 의해
$$
\int_{\partial\Delta} f = \lim_{n \to \infty} \int_{\partial\Delta} f_n
$$
이다. [[goursat-theorem|구르사 정리]]에 의해 오른쪽의 모든 항은 $0$이므로 $\int_{\partial\Delta} f = 0$이다. $a$, $b$, $c$는 $\Delta(a, b, c) \subseteq G$인 아무 복소수였으므로 [[morera-theorem|모레라 정리]]의 (1)에 의해 $f$는 정칙함수이다.

**2의 증명.** $a \in G$라 하고, $B(a, r) \subseteq G$이고 $(f_n)$이 $B(a, r)$ 위에서 고르게 수렴하는 $r > 0$을 잡는다. $\varepsilon$을 양의 실수라 하자. 자연수 $N$이 있어 $n \ge N$인 모든 자연수 $n$과 $B(a, r)$의 모든 $w$에서 $|f_n(w) - f(w)| < \varepsilon r / 4$이다. $n \ge N$이고 $z \in B(a, r/2)$라 하자. $w \in B(z, r/2)$이면 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (5)에 의해 $|w - a| \le |w - z| + |z - a| < r$이므로 $B(z, r/2) \subseteq B(a, r) \subseteq G$이다. $h = f_n - f$는 (1)과 [[complex-derivative-rules|복소 미분의 법칙]]의 (1)에 의해 정칙함수이고 $h' = f_n' - f'$이다. 코시 (4)를 $h$, 중심 $z$, 반지름 $r/2$, $M = \varepsilon r / 4$, 차수 $1$로 쓰면
$$
|f_n'(z) - f'(z)| \le \frac{\varepsilon r / 4}{r / 2} = \frac{\varepsilon}{2} < \varepsilon
$$
이다. $N$은 $z$에 따르지 않으므로 $n$번째 항이 $f_n'$인 열은 $B(a, r/2)$ 위에서 $f'$으로 고르게 수렴한다. $a$는 아무 점이었으므로 이 열은 $f'$으로 국소적으로 고르게 수렴한다. 마지막 문장은 국소 (1)과 점별 수렴의 정의에서 나온다.

**3의 증명.** $k$에 대한 귀납으로 보인다. $k = 0$이면 [[higher-complex-derivatives|고계 복소 도함수]]의 (1)에 의해 $f_n^{(0)} = f_n$, $f^{(0)} = f$이므로 가정이다. $k$에서 성립한다고 하자. 코시 (1)에 의해 모든 $f_n^{(k)}$는 정칙함수이므로, $n$번째 항이 $f_n^{(k)}$인 열과 그 극한 $f^{(k)}$에 (2)를 쓸 수 있다. [[higher-complex-derivatives|고계 복소 도함수]]의 (1)에 의해 $(f_n^{(k)})' = f_n^{(k+1)}$이고 $(f^{(k)})' = f^{(k+1)}$이므로 $k + 1$에서도 성립한다. $\blacksquare$
:::

## 예시와 반례

:::example[도함수의 열은 고르게 수렴하지 않을 수 있다]
$G = B(0, 1)$에서 $f_n(z) = z + z^n/n$으로 정합시다. $|f_n(z) - z| = |z|^n/n \le 1/n$이므로 $(f_n)$은 $f(z) = z$로 $B(0, 1)$ 전체에서 고르게 수렴합니다. 도함수는 $f_n'(z) = 1 + z^{n-1}$입니다([[complex-derivative-rules|복소 미분의 법칙]]의 (1), (4)). (2)에 의해 이 열은 $f'(z) = 1$로 국소적으로 고르게 수렴합니다. 그러나 $B(0, 1)$ 전체에서 고르게 수렴하지는 않습니다. 고르게 수렴한다면 $\varepsilon$마다 어떤 번호부터 모든 점에서 $|z^{n-1}| < \varepsilon$이고, 번호를 하나 옮기면 $z^n$의 열이 고르게 수렴하게 되어 [[locally-uniform-convergence|국소적으로 고른 수렴]]의 (5)와 어긋납니다. 곧 $(f_n)$이 고르게 수렴해도 (2)의 결론은 "국소적으로"까지입니다.
:::

:::counterexample[실함수에서는 극한이 미분가능하지 않을 수 있다]
실수 $x$에서 $g_n(x) = \sqrt{x^2 + 1/n}$으로 정한 $g_n : \mathbb{R} \to \mathbb{R}$를 봅시다. $x^2 + 1/n > 0$이므로 [[real-power]]의 (3), (7)의 (ii)와 [[chain-rule]]의 (2)에 의해 $g_n$은 미분가능한 함수입니다. $x^2 \le x^2 + 1/n \le (|x| + 1/\sqrt{n})^2$이므로 $|x| \le g_n(x) \le |x| + 1/\sqrt{n}$이고, $(g_n)$은 $|x|$로 $\mathbb{R}$ 전체에서 고르게 수렴합니다. 그런데 $|x|$는 [[derivative]]의 (3)에 의해 $0$에서 미분가능하지 않습니다. 곧 실수 위의 미분가능한 함수에서는 (1)에 해당하는 결론이 성립하지 않을 수 있습니다.
:::

## 확인 질문

:::check[(2)의 증명에서 원판의 반지름을 $r$에서 $r/2$로 줄이는 까닭은 무엇인가?]
$z$에서의 코시 부등식은 $z$를 중심으로 한 원판 위에서 $|f_n - f|$가 작다는 것을 요구합니다. $|f_n - f|$를 누른 곳은 $B(a, r)$뿐이므로 $z$ 둘레의 원판이 그 안에 들어야 합니다. $z$가 $B(a, r)$의 둘레에 가까우면 그런 원판의 반지름이 $0$에 가까워지고, 코시 부등식의 분모가 작아져 어림이 $z$와 상관없는 수로 눌리지 않습니다. $z \in B(a, r/2)$이면 반지름 $r/2$인 원판이 늘 들어갑니다.
:::

:::check[$(f_n)$이 정함수의 열이고 $\mathbb{C}$에서 상수함수 $f(z) = 5$로 국소적으로 고르게 수렴하면, $f_n'(z)$와 $f_n''(z)$는 어디로 가는가?]
모든 $z$에서 둘 다 $0$으로 수렴합니다. $f' = 0$이고 $f'' = 0$이므로 (3)을 $k = 1$, $k = 2$로 쓰면 됩니다. $f_n$이 상수함수일 필요는 없습니다. $f_n(z) = 5 + z/n$이 그 예입니다.
:::
