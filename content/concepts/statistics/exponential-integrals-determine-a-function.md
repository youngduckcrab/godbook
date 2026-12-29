---
title: 지수함수를 곱한 적분이 함수를 정한다
title_en: Integrals Against Exponentials Determine a Function
aliases: [지수함수를 곱한 적분의 유일성, 지수적분의 유일성, 라플라스 변환의 유일성, uniqueness of Laplace transforms, integrals against exponentials]
kind: theorem
field: statistics
msc: ["62B05", "44A10"]
level: undergrad
summary: 함수 f 에 지수함수 exp⟨η, T⟩ 를 곱한 합이나 적분이 η 의 어떤 열린집합 전체에서 0 이면, exp⟨η, T⟩ 대신 T 의 어떤 연속함수를 곱해도 그 값은 0 이다. 합이면 T 의 값이 같은 점들 위의 f 의 합이 모두 0 이고, T 가 항등함수인 적분이면 f 는 연속인 점마다 0 이다. 지수함수를 곱한 적분이 η 에 대해 무한 번 미분가능하고 적분 안에서 미분해도 된다는 것도 나머지의 어림과 함께 보인다.
requires: [statistical-model, integral-on-an-open-set, probability-density-on-an-open-set, decreasing-limits-of-integrals, null-set-in-rn, sum-of-nonnegative-terms-over-a-set, absolutely-summable-function, extended-nonnegative-reals, trigonometric-approximation-in-several-variables, exponential-function, laws-of-exponential-function, exponential-power-series, real-power, cosine-and-sine, trigonometric-addition-formulas, power-series-of-cosine-and-sine, power-series, series-indexed-from-zero, uniqueness-of-power-series-coefficients, factorial-from-zero, power-of-a-real-number, absolute-value, triangle-inequality, archimedean-property, mathematical-induction, interval, derivative, higher-derivative, standard-inner-product, euclidean-metric-on-rn, open-set-in-metric-space, heine-borel-in-rn, composition-of-continuous-maps, continuity-of-maps-into-rn, upper-bound-and-supremum]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "10.2절 Main Theorems and Proofs, Theorem 10.7 의 Idea of proof (p.78); 10.3절 Worked Examples, Example 10.11 (p.79); 11.2절 Main Theorems and Proofs, Theorem 11.8 의 증명 (p.84)"
    checked: original
    note: "출처는 지수족의 완비성을 증명의 뼈대로만 적는다. g 의 양의 부분과 음의 부분의 라플라스 변환이 열린집합에서 같다는 데까지 가고, 거기서 두 함수가 같다는 것은 라플라스 변환의 유일성(해석적 확장)을 다른 책에서 인용한다. 이 항목은 그 자리에 쓸 사실을 이 사이트의 합과 적분으로 진술하고 증명한다. 복소함수의 해석적 확장 대신, 실수 지수의 멱급수 전개로 코사인과 사인을 곱한 적분이 0 임을 얻고 삼각다항식으로 근사한다. 예시 '유한 합에서는 다항식의 계수' 는 Example 10.11 이 이항분포의 완비성을 보이는 방법, 곧 열린구간에서 0 인 다항식의 계수가 모두 0 이라는 것과 같은 발상이다. Theorem 11.8 의 증명은 h(x)exp(η·t(x)) 의 적분을 적분 안에서 미분하고 그래도 되는 까닭은 적지 않는다. (2)가 한 모수에서 그 까닭을 준다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
모형의 합 $\int_{\mathcal{X}} f$, 이산형, 연속형, 표본공간은 [[statistical-model|통계모형과 통계량]]의 것이다. 상자마다 적분가능은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이고 "상자마다 영집합"은 [[decreasing-limits-of-integrals|0 으로 줄어드는 함수열의 적분]]의 것이다. $e^u$는 [[real-power|양수의 실수 거듭제곱]]의 것이고 $\exp(u)$와 같다. $\cos$과 $\sin$은 [[cosine-and-sine|코사인과 사인]]의 것이고, 두 함수의 멱급수의 계수 $c_j$, $s_j$는 [[power-series-of-cosine-and-sine|코사인과 사인의 멱급수]]의 것이다. $0$부터의 유한 합과 급수는 [[series-indexed-from-zero]]의 것이고 $0^0 = 1$이다. 무한 번 미분가능과 $G^{(j)}$는 [[higher-derivative|고계 도함수]]의 것이다. $d$와 $k$는 자연수이다. $\mathbb{R}^k$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고, $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|ℝⁿ 의 표준내적]]이다.

**설정.** $\mathcal{X}$는 공집합이 아닌 가산집합이거나(이산형) $\mathbb{R}^d$의 공집합이 아닌 열린집합이다(연속형). $\int_{\mathcal{X}}$는 표본공간이 $\mathcal{X}$인 통계모형의 모형의 합이고, $\mathcal{X}$와 형만으로 정해진다. 연속형에서 쓰는 적분은 리만 적분의 상한이다. 아래에서 $w$, $f$는 $\mathcal{X} \to \mathbb{R}$이고 $S : \mathcal{X} \to \mathbb{R}$, $T : \mathcal{X} \to \mathbb{R}^k$이다. 연속형에서는 $w$, $f$가 상자마다 적분가능하고 $S$, $T$가 연속이라고 둔다. $f\kappa(T)$는 $x$에서의 값이 $f(x)\,\kappa(T(x))$인 함수이고, 다른 식도 이렇게 읽는다. 이산형에서는 아무 조건도 더 두지 않는다.

다음이 성립한다. 합이나 적분 기호 안에 나오는 함수는 연속형에서 모두 상자마다 적분가능하다.

1. (전개와 나머지) $c$가 양의 실수이고 $C = \int_{\mathcal{X}} |w|\,e^{c|S|} < \infty$라 하자.
   - (i) $0$ 이상인 모든 정수 $j$에서 $\int_{\mathcal{X}} |w|\,|S|^j \le j!\,c^{-j}\,C$이다. 따라서 실수 $M_j = \int_{\mathcal{X}} wS^j$가 정해진다.
   - (ii) $0 < c' < c$이면 $0$ 이상인 모든 정수 $j$에서
     $$
     \begin{aligned}
     &\int_{\mathcal{X}} |w|\,|S|^j\,e^{c'|S|} \\
     &\quad \le j!\,(c - c')^{-j}\,C
     \end{aligned}
     $$
     이다.
   - (iii) $F$가 $\exp$, $\cos$, $\sin$ 가운데 하나이고 $(a_j)_{j \ge 0}$이 그 멱급수의 계수라 하자. 곧 $a_j$는 차례로 $1/j!$, $c_j$, $s_j$이다. $s$가 $|s| \le c$인 실수이면 $\int_{\mathcal{X}} |w\,F(sS)| < \infty$이고, $0$ 이상인 모든 정수 $N$에서
     $$
     \begin{aligned}
     &\Bigl| \int_{\mathcal{X}} w\,F(sS) - \sum_{j=0}^{N-1} a_j M_j s^j \Bigr| \\
     &\quad \le \Bigl(\frac{|s|}{c}\Bigr)^{N} C
     \end{aligned}
     $$
     이다. 따라서 $|s| < c$이면 $\int_{\mathcal{X}} w\,F(sS) = \sum_{j=0}^{\infty} a_j M_j s^j$이다.
2. (적분 안에서 미분하기) $J$가 $\mathbb{R}$의 유계이거나 유계가 아닌 열린구간이고 모든 $\eta \in J$에서 $\int_{\mathcal{X}} |w|\,e^{\eta S} < \infty$라 하자. 그러면 $0$ 이상인 모든 정수 $j$와 모든 $\eta \in J$에서 $\int_{\mathcal{X}} |w|\,|S|^j\,e^{\eta S} < \infty$이고, $G(\eta) = \int_{\mathcal{X}} w\,e^{\eta S}$로 정한 $G : J \to \mathbb{R}$는 무한 번 미분가능하며
   $$
   G^{(j)}(\eta) = \int_{\mathcal{X}} wS^j\,e^{\eta S}
   $$
   이다.
3. (유일성) $H$가 $\mathbb{R}^k$의 공집합이 아닌 열린집합이고, 모든 $\eta \in H$에서
   $$
   \begin{gathered}
   \int_{\mathcal{X}} |f|\,e^{\langle \eta, T \rangle} < \infty, \\
   \int_{\mathcal{X}} f\,e^{\langle \eta, T \rangle} = 0
   \end{gathered}
   $$
   이라 하자. $\kappa : \mathbb{R}^k \to \mathbb{R}$가 연속이고 $\int_{\mathcal{X}} |f\kappa(T)| < \infty$이면
   $$
   \int_{\mathcal{X}} f\kappa(T) = 0
   $$
   이다. $|t_i| > A$인 $i$가 있는 모든 $t$에서 $\kappa(t) = 0$인 실수 $A > 0$이 있으면 조건 $\int_{\mathcal{X}} |f\kappa(T)| < \infty$는 저절로 성립한다.
4. (함수의 값) $f$, $T$, $H$가 (3)의 가정을 만족한다고 하자.
   - (i) 이산형이면 모든 $t \in \mathbb{R}^k$에서 $f$는 $\{T = t\} = \{x \in \mathcal{X} : T(x) = t\}$ 위에서 [[absolutely-summable-function|절대합가능]]하고 $\sum_{x \in \{T = t\}} f(x) = 0$이다. 특히 $T$가 단사이면 $f$의 값은 모두 $0$이다.
   - (ii) 연속형이고 $d = k$이며 모든 $x \in \mathcal{X}$에서 $T(x) = x$이면, $f$가 연속인 모든 점 $x$에서 $f(x) = 0$이고 $\{x \in \mathcal{X} : f(x) \ne 0\}$은 $\mathcal{X}$의 상자마다 영집합이다.
:::

:::english
The sum over the model $\int_{\mathcal{X}} f$, the discrete and continuous types, and sample spaces are those of the entry on statistical models. Integrability on every box and sets that are null on every box are those of the corresponding entries. Here $e^u$ equals $\exp(u)$, and $c_j$ and $s_j$ are the coefficients of the power series of $\cos$ and $\sin$. Finite sums from $0$ and series are those of the entry on series indexed from zero, and $0^0 = 1$. Infinite differentiability and $G^{(j)}$ are those of the entry on higher derivatives. The numbers $d$ and $k$ are natural numbers, $\mathbb{R}^k$ carries the Euclidean metric, and $\langle \cdot, \cdot \rangle$ is the standard inner product.

**Setting.** $\mathcal{X}$ is either a nonempty countable set (discrete type) or a nonempty open subset of $\mathbb{R}^d$ (continuous type). $\int_{\mathcal{X}}$ is the sum over the model for a statistical model with sample space $\mathcal{X}$; it is determined by $\mathcal{X}$ and the type alone. The integral of the continuous type is a supremum of Riemann integrals. Below, $w, f : \mathcal{X} \to \mathbb{R}$, $S : \mathcal{X} \to \mathbb{R}$ and $T : \mathcal{X} \to \mathbb{R}^k$. In the continuous type $w$ and $f$ are assumed integrable on every box, and $S$ and $T$ continuous. We write $f\kappa(T)$ for the function whose value at $x$ is $f(x)\,\kappa(T(x))$, and read other expressions in the same way. In the discrete type no further condition is imposed.

The following hold. In the continuous type every function appearing under the sum or integral sign is integrable on every box.

1. (Expansion and remainder) Let $c$ be a positive real number with $C = \int_{\mathcal{X}} |w|\,e^{c|S|} < \infty$.
   - (i) $\int_{\mathcal{X}} |w|\,|S|^j \le j!\,c^{-j}\,C$ for every integer $j \ge 0$. Hence the real number $M_j = \int_{\mathcal{X}} wS^j$ is defined.
   - (ii) If $0 < c' < c$, then for every integer $j \ge 0$
     $$
     \begin{aligned}
     &\int_{\mathcal{X}} |w|\,|S|^j\,e^{c'|S|} \\
     &\quad \le j!\,(c - c')^{-j}\,C.
     \end{aligned}
     $$
   - (iii) Let $F$ be one of $\exp$, $\cos$, $\sin$, and let $(a_j)_{j \ge 0}$ be the coefficients of its power series, that is, $1/j!$, $c_j$, $s_j$ respectively. If $s$ is a real number with $|s| \le c$, then $\int_{\mathcal{X}} |w\,F(sS)| < \infty$, and for every integer $N \ge 0$
     $$
     \begin{aligned}
     &\Bigl| \int_{\mathcal{X}} w\,F(sS) - \sum_{j=0}^{N-1} a_j M_j s^j \Bigr| \\
     &\quad \le \Bigl(\frac{|s|}{c}\Bigr)^{N} C.
     \end{aligned}
     $$
     Hence $\int_{\mathcal{X}} w\,F(sS) = \sum_{j=0}^{\infty} a_j M_j s^j$ if $|s| < c$.
2. (Differentiating under the integral) Let $J$ be a bounded or unbounded open interval in $\mathbb{R}$ with $\int_{\mathcal{X}} |w|\,e^{\eta S} < \infty$ for every $\eta \in J$. Then $\int_{\mathcal{X}} |w|\,|S|^j\,e^{\eta S} < \infty$ for every integer $j \ge 0$ and every $\eta \in J$, the function $G : J \to \mathbb{R}$ given by $G(\eta) = \int_{\mathcal{X}} w\,e^{\eta S}$ is infinitely differentiable, and
   $$
   G^{(j)}(\eta) = \int_{\mathcal{X}} wS^j\,e^{\eta S}.
   $$
3. (Uniqueness) Let $H$ be a nonempty open subset of $\mathbb{R}^k$, and suppose that for every $\eta \in H$
   $$
   \begin{gathered}
   \int_{\mathcal{X}} |f|\,e^{\langle \eta, T \rangle} < \infty, \\
   \int_{\mathcal{X}} f\,e^{\langle \eta, T \rangle} = 0.
   \end{gathered}
   $$
   If $\kappa : \mathbb{R}^k \to \mathbb{R}$ is continuous and $\int_{\mathcal{X}} |f\kappa(T)| < \infty$, then
   $$
   \int_{\mathcal{X}} f\kappa(T) = 0.
   $$
   If there is a real number $A > 0$ such that $\kappa(t) = 0$ for every $t$ having some $i$ with $|t_i| > A$, then the condition $\int_{\mathcal{X}} |f\kappa(T)| < \infty$ holds automatically.
4. (Values of the function) Let $f$, $T$, $H$ satisfy the assumptions of (3).
   - (i) In the discrete type, for every $t \in \mathbb{R}^k$ the function $f$ is absolutely summable on $\{T = t\} = \{x \in \mathcal{X} : T(x) = t\}$, and $\sum_{x \in \{T = t\}} f(x) = 0$. In particular, if $T$ is injective, all values of $f$ are $0$.
   - (ii) In the continuous type, if $d = k$ and $T(x) = x$ for every $x \in \mathcal{X}$, then $f(x) = 0$ at every point $x$ where $f$ is continuous, and $\{x \in \mathcal{X} : f(x) \ne 0\}$ is null on every box of $\mathcal{X}$.
:::

## 직관

다항식 하나를 생각해 보세요. $f(0) + f(1)r + f(2)r^2$이 $r$의 어떤 구간 전체에서 $0$이면 계수가 모두 $0$입니다. $r = e^\eta$로 쓰면 이 식은 $\sum_x f(x)\,e^{\eta x}$이고, 이 정리의 가장 단순한 경우입니다. 점이 무한히 많거나 합이 적분으로 바뀌어도 같은 결론이 나온다는 것이 (3)과 (4)입니다.

적분에서는 "계수"를 하나씩 꺼낼 수 없습니다. 대신 지수함수를 다른 함수로 바꾸어 갑니다. $\eta$가 열린집합을 움직이므로 지수를 조금씩 바꾸며 멱급수로 펼칠 수 있고, 계수를 비교하면 $T$의 거듭제곱을 곱한 적분이 $0$입니다. 거듭제곱을 코사인과 사인으로 다시 모으고, 코사인과 사인으로 아무 연속함수나 근사합니다. 연속함수를 마음대로 고를 수 있게 되면 한 점의 둘레에서만 $0$이 아닌 함수를 골라 $f$의 값을 읽습니다.

(1)의 어림은 이 과정에서 합과 적분의 순서를 바꾸는 일을 모두 맡습니다. $|w|e^{c|S|}$의 적분이 유한하다는 것 하나로 모든 거듭제곱의 적분과 나머지를 한꺼번에 누릅니다. (2)는 이 어림을 둘째 항까지만 쓴 것입니다.

## 증명

:::idea
한 방향 $y$를 정하고 $\langle y, T \rangle$ 하나만 봅니다. 가정에서 지수를 이 방향으로 조금 움직이면 멱급수가 $0$이므로 $\langle y, T \rangle$의 모든 거듭제곱을 곱한 적분이 $0$입니다. 이것으로 $\cos(a\langle y, T \rangle)$과 $\sin(a\langle y, T \rangle)$을 곱한 적분이 작은 $a$에서 $0$임을 얻고, 덧셈정리로 $a$를 일정한 폭씩 넓혀 모든 $a$에 이릅니다. 그다음 연속함수를 삼각다항식으로 근사하고, 상자 밖의 몫은 $|f|$의 적분의 꼬리로 누릅니다.
:::

:::hint[힌트 1]
$|u|^j/j! \le e^{|u|}$입니다. 이것을 $u = cS(x)$에 쓰면 $|S|^j$의 적분을 어떻게 누를 수 있나요? $|s| \le c$일 때 $N$차부터의 꼬리에서 $(|s|/c)^N$을 꺼내 보세요.
:::

:::hint[힌트 2]
$\int f_0 S^j \cos(aS) = 0$이 모든 $j$에서 성립한다고 하고, $\cos((a+b)S)$를 덧셈정리로 펼친 뒤 $\cos(bS)$를 멱급수로 전개해 보세요. $b$를 얼마나 크게 잡을 수 있나요? 그 폭이 $a$에 따라 달라지나요?
:::

:::hint[힌트 3]
근사하는 삼각다항식은 상자 밖에서 연속함수에 가깝지 않습니다. 그러나 크기는 정해진 수보다 커지지 않습니다. 상자 밖에서 $|f_0|$의 적분이 작다는 것을 쓰세요.
:::

:::proof
**준비.** 표본공간이 $\mathcal{X}$인 통계모형은 언제나 하나는 있다. 이산형이면 한 점 $a \in \mathcal{X}$를 잡아 $a$에서 $1$, 다른 점에서 $0$인 함수를 쓰고, 연속형이면 $\mathcal{X}$에 포함되는 비퇴화 닫힌 상자 $B$를 잡아 $\chi_B/\operatorname{vol}(B)$를 쓴다($\chi_B$의 적분은 [[integral-on-an-open-set|열린집합 위의 적분]]의 (5)의 (ii)에 의해 $\operatorname{vol}(B)$이다). 따라서 [[statistical-model|통계모형과 통계량]]의 (1), (2)를 $\mathcal{X}$에 쓸 수 있다. 이 증명에서 (O2)는 그 항목의 (2)를 뜻한다.

연속형에서 $h : \mathbb{R}^k \to \mathbb{R}$가 연속이면 $h \circ T$는 연속이고([[composition-of-continuous-maps|연속함수의 합성]]의 (1)), 따라서 상자마다 적분가능하다. 상자마다 적분가능한 함수의 합, 곱, 절댓값도 그렇다([[integral-on-an-open-set|열린집합 위의 적분]]의 (2)의 (ii), (iv)). $S$의 연속함수도 같다. 아래에 나오는 함수는 모두 $w$, $f$와 $S$나 $T$의 연속함수로 이렇게 만들어지므로 상자마다 적분가능하고, 이것을 다시 말하지 않는다.

**1의 증명.** $j$가 $0$ 이상인 정수이고 $b > 0$, $u \ge 0$이면 [[exponential-power-series|지수함수의 멱급수]]의 (3)에 의해 $(bu)^j/j! \le e^{bu}$, 곧
$$
u^j \le j!\,b^{-j}\,e^{bu}
$$
이다. $b = c$, $u = |S(x)|$로 두고 (O2)의 (i)를 쓰면 (i)의 부등식을 얻고, 특히 $M_j$가 정해진다. $b = c - c'$으로 두면 모든 점에서 $|w|\,|S|^j e^{c'|S|} \le j!\,(c - c')^{-j}\,|w|\,e^{c|S|}$이므로 (ii)를 얻는다.

(iii)을 보이자. [[exponential-power-series|지수함수의 멱급수]]의 (1)과 [[power-series-of-cosine-and-sine|코사인과 사인의 멱급수]]의 (1), (2)에 의해 모든 실수 $u$에서 $F(u) = \sum_{j=0}^{\infty} a_j u^j$이고 $|a_j| \le 1/j!$이다. $|s| \le c$라 하고 $u = sS(x)$로 두자. $j \ge N$이면 $(|s|/c)^j \le (|s|/c)^N$이므로
$$
\begin{aligned}
|a_j u^j| &\le \Bigl(\frac{|s|}{c}\Bigr)^{j} \frac{(c|S(x)|)^j}{j!} \\
&\le \Bigl(\frac{|s|}{c}\Bigr)^{N} \frac{(c|S(x)|)^j}{j!}
\end{aligned}
$$
이다. $j \ge N$인 항만 남기고 나머지 항을 $0$으로 바꾼 급수에 [[series-indexed-from-zero]]의 (9), (10), (11)을 쓰고 [[exponential-power-series|지수함수의 멱급수]]의 (1)을 쓰면
$$
\begin{aligned}
&\Bigl| F(u) - \sum_{j=0}^{N-1} a_j u^j \Bigr| \\
&\quad \le \Bigl(\frac{|s|}{c}\Bigr)^{N} e^{c|S(x)|}
\end{aligned}
$$
이다. $N = 0$으로 두면 $|w\,F(sS)| \le |w|\,e^{c|S|}$이므로 (O2)의 (ii)에 의해 $\int_{\mathcal{X}} |w\,F(sS)| < \infty$이다. 일반의 $N$에서는 양변에 $|w(x)|$를 곱하고 (O2)의 (iii)을 쓰면, $\int_{\mathcal{X}} w \cdot a_j(sS)^j = a_j M_j s^j$이므로 (iii)의 부등식을 얻는다. $|s| < c$이면 $N$이 커질 때 오른쪽은 $0$으로 수렴하므로 급수로 쓴 식이 성립한다.

**2의 증명.** $0$ 이상인 정수 $n$에 대하여 다음 문장을 $A_n$이라 하자. "(2)의 가정을 만족하는 모든 $w$에서, $G$는 $n$번 미분가능하고 $G^{(n)}(\eta) = \int_{\mathcal{X}} wS^n e^{\eta S}$이다."

먼저 $w$가 (2)의 가정을 만족한다고 하고 $\eta_0 \in J$를 잡자. $J$가 열린구간이므로 $\eta_0 - c$와 $\eta_0 + c$가 모두 $J$에 드는 $c > 0$이 있다. $w_0 = w\,e^{\eta_0 S}$로 두면, $e^{c|S|} \le e^{cS} + e^{-cS}$이므로
$$
\begin{aligned}
C &= \int_{\mathcal{X}} |w_0|\,e^{c|S|} \\
&\le \int_{\mathcal{X}} |w|\,e^{(\eta_0 + c)S} \\
&\quad + \int_{\mathcal{X}} |w|\,e^{(\eta_0 - c)S} < \infty
\end{aligned}
$$
이다. (1)의 (i)에 의해 모든 $j$에서 $\int_{\mathcal{X}} |w|\,|S|^j e^{\eta_0 S} < \infty$이다. $\eta_0$은 $J$의 아무 점이므로 (2)의 첫 결론이 나오고, 모든 $j$에서 $wS^j$도 (2)의 가정을 만족한다. 또 (1)의 (iii)을 $w_0$, $F = \exp$, $N = 2$에 쓰면 $0 < |s| \le c$인 모든 $s$에서
$$
\begin{aligned}
&\Bigl| \frac{G(\eta_0 + s) - G(\eta_0)}{s} - \int_{\mathcal{X}} wS\,e^{\eta_0 S} \Bigr| \\
&\quad \le \frac{|s|\,C}{c^2}
\end{aligned}
$$
이다. 오른쪽은 $s \to 0$일 때 $0$으로 수렴하므로 $G$는 $\eta_0$에서 [[derivative|미분가능]]하고 $G'(\eta_0) = \int_{\mathcal{X}} wS\,e^{\eta_0 S}$이다.

$A_0$은 분명하다. $A_n$이 성립한다고 하고 $w$가 (2)의 가정을 만족한다고 하자. 방금 본 것에 의해 $G$는 미분가능한 함수이고, $G'$은 $w$ 대신 $wS$로 만든 함수이다. $wS$도 (2)의 가정을 만족하므로 $A_n$에 의해 $G'$은 $n$번 미분가능하고 $(G')^{(n)}(\eta) = \int_{\mathcal{X}} wS^{n+1} e^{\eta S}$이다. [[higher-derivative|고계 도함수]]의 (4)에 의해 $A_{n+1}$이 성립한다. [[mathematical-induction]]에 의해 모든 $A_n$이 성립한다.

**3의 증명.**

**1단계 (꼬리).** $g : \mathcal{X} \to \mathbb{R}$의 값이 $0$ 이상이고(연속형에서는 상자마다 적분가능하고) $\int_{\mathcal{X}} g < \infty$이며 $\varepsilon > 0$이라 하자. 이때 다음을 만족하는 $B > 0$이 있음을 보인다.

- (꼬) $u : \mathcal{X} \to \mathbb{R}$가 모든 점에서 $0 \le u \le g$이고(연속형에서는 상자마다 적분가능하고), 모든 $i$에서 $|T_i(x)| \le B$인 모든 $x$에서 $u(x) = 0$이면 $\int_{\mathcal{X}} u < \varepsilon$이다.

이산형이면 $\sum_{x \in E} g(x) > \int_{\mathcal{X}} g - \varepsilon$인 유한집합 $E \subseteq \mathcal{X}$가 있다. 오른쪽이 음수이면 $E = \emptyset$이면 되고, 그렇지 않으면 [[sum-of-nonnegative-terms-over-a-set]]의 (2)의 (iv)에 의해 있다. $E$의 모든 점 $x$와 모든 $i$에서 $|T_i(x)| \le B$인 $B > 0$을 잡으면, (꼬)의 $u$는 $E$에서 $0$이므로 $u \le g - \chi_E g$이고 $\int_{\mathcal{X}} u \le \int_{\mathcal{X}} g - \sum_{x \in E} g(x) < \varepsilon$이다.

연속형이면 $\int_{\mathcal{X}} g$는 $\mathcal{X}$에 포함되는 콤팩트 조르당 가측 집합 $E$에 대한 $\int_E g$의 상한이므로 $\int_E g > \int_{\mathcal{X}} g - \varepsilon$인 $E$가 있다($E = \emptyset$일 수도 있다). $T$의 성분 $T_1, \dots, T_k$는 연속이고([[continuity-of-maps-into-rn]]의 (1)) $E$가 공집합이 아니면 $E$ 위에서 최댓값과 최솟값을 가지므로([[heine-borel-in-rn|하이네–보렐 정리]]의 (4)) $E$의 모든 점 $x$와 모든 $i$에서 $|T_i(x)| \le B$인 $B > 0$이 있다. $u \le g - \chi_E g$이고 [[integral-on-an-open-set|열린집합 위의 적분]]의 (5)의 (ii)에 의해 $\int_{\mathcal{X}} \chi_E g = \int_E g$이므로 $\int_{\mathcal{X}} u \le \int_{\mathcal{X}} g - \int_E g < \varepsilon$이다.

이 단계를 뒤에서 쓸 때는 연속함수로 자른다. 실수 $\rho$에 대하여
$$
\tau_\rho(t) = \min\bigl\{1, \max\{0, \lVert t \rVert - \rho\}\bigr\}
$$
로 정한 $\tau_\rho : \mathbb{R}^k \to \mathbb{R}$는 연속이고 $0 \le \tau_\rho \le 1$이다. $\lVert t \rVert \le \rho$이면 $\tau_\rho(t) = 0$이고 $\lVert t \rVert \ge \rho + 1$이면 $\tau_\rho(t) = 1$이다. 모든 $i$에서 $|t_i| \le B$이면 $\lVert t \rVert \le kB$이므로([[heine-borel-in-rn|하이네–보렐 정리]]의 (2)), $\rho \ge kB$이면 $u = g\,\tau_\rho(T)$는 (꼬)의 조건을 만족한다.

**2단계 (지수를 옮기기).** $\eta_0 \in H$를 잡자. $H$가 열린집합이므로 [[heine-borel-in-rn|하이네–보렐 정리]]의 (2)에 의해, 모든 $i$에서 $|v_i| \le c$인 모든 $v \in \mathbb{R}^k$에서 $\eta_0 + v \in H$인 $c > 0$이 있다. $f_0 = f\,e^{\langle \eta_0, T \rangle}$으로 두자. 가정에 의해 그런 모든 $v$에서
$$
\begin{gathered}
\int_{\mathcal{X}} |f_0|\,e^{\langle v, T \rangle} < \infty, \\
\int_{\mathcal{X}} f_0\,e^{\langle v, T \rangle} = 0
\end{gathered}
$$
이다. 점 $x$마다 $\sigma_i = 1$($T_i(x) \ge 0$일 때), $\sigma_i = -1$($T_i(x) < 0$일 때)로 두면 $c(|T_1(x)| + \cdots + |T_k(x)|) = \langle c\sigma, T(x) \rangle$이다. 모든 성분이 $1$이나 $-1$인 $\sigma$는 유한 개($2^k$개)이고 $c\sigma$는 위의 $v$의 조건을 만족하므로
$$
\begin{aligned}
&\int_{\mathcal{X}} |f_0|\,e^{c(|T_1| + \cdots + |T_k|)} \\
&\quad \le \sum_{\sigma} \int_{\mathcal{X}} |f_0|\,e^{\langle c\sigma, T \rangle} < \infty
\end{aligned}
$$
이다. 특히 $\int_{\mathcal{X}} |f_0| < \infty$이다.

**3단계 (한 방향의 코사인과 사인).** $y \in \mathbb{R}^k$라 하자. $S = \langle y, T \rangle$로 두고
$$
\begin{aligned}
\int_{\mathcal{X}} f_0 \cos S &= 0, \\
\int_{\mathcal{X}} f_0 \sin S &= 0
\end{aligned}
$$
임을 보인다. 모든 $i$에서 $c'|y_i| \le c$인 $c' > 0$을 하나 잡자. $c'|S| \le c(|T_1| + \cdots + |T_k|)$이므로 $C_0 = \int_{\mathcal{X}} |f_0|\,e^{c'|S|} < \infty$이다. $|s| < c'$이면 $sy$는 2단계의 $v$의 조건을 만족하므로 $\int_{\mathcal{X}} f_0\,e^{sS} = 0$이고, (1)의 (iii)에 의해
$$
\sum_{j=0}^{\infty} \frac{1}{j!}\Bigl(\int_{\mathcal{X}} f_0 S^j\Bigr) s^j = 0
$$
이다. [[uniqueness-of-power-series-coefficients|멱급수의 계수는 하나로 정해진다]]의 (3)에 의해 모든 $j$에서 $\int_{\mathcal{X}} f_0 S^j = 0$이다.

실수 $a$가 다음을 만족할 때 $a$가 좋다고 하자. $0$ 이상인 모든 정수 $j$에서
$$
\begin{aligned}
\int_{\mathcal{X}} f_0 S^j \cos(aS) &= 0, \\
\int_{\mathcal{X}} f_0 S^j \sin(aS) &= 0
\end{aligned}
$$
이다((1)의 (i)와 $|\cos| \le 1$, $|\sin| \le 1$에 의해 두 적분은 정해진다). 방금 본 것에 의해 $0$은 좋다. $a$가 좋고 $|b| < c'/2$이면 $a + b$도 좋다는 것을 보이자. $j$를 정하고 $w_1 = f_0 S^j \cos(aS)$, $w_2 = f_0 S^j \sin(aS)$로 두자. (1)의 (ii)를 $w = f_0$과 $c'/2 < c'$에 쓰면
$$
\begin{aligned}
&\int_{\mathcal{X}} |w_i|\,e^{(c'/2)|S|} \\
&\quad \le \int_{\mathcal{X}} |f_0|\,|S|^j\,e^{(c'/2)|S|} < \infty
\end{aligned}
$$
이다($i = 1, 2$). 따라서 $w_i$와 양수 $c'/2$에 (1)의 (iii)을 쓸 수 있다. $a$가 좋으므로 $0$ 이상인 모든 정수 $l$에서 $\int_{\mathcal{X}} w_i S^l = 0$이고, 급수의 모든 항이 $0$이므로
$$
\int_{\mathcal{X}} w_i \cos(bS) = \int_{\mathcal{X}} w_i \sin(bS) = 0
$$
이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1)에 의해
$$
\begin{aligned}
&f_0 S^j \cos((a + b)S) \\
&\quad = w_1 \cos(bS) - w_2 \sin(bS), \\
&f_0 S^j \sin((a + b)S) \\
&\quad = w_2 \cos(bS) + w_1 \sin(bS)
\end{aligned}
$$
이므로 두 적분은 $0$이다. $j$는 무엇이어도 되므로 $a + b$는 좋다.

폭 $c'/2$는 $y$와 $c$만으로 정한 것이고 $a$에 따라 달라지지 않는다. [[archimedean-property]]의 (1)에 의해 $2/c' < n$인 자연수 $n$이 있고, $b = 1/n$으로 두면 $|b| < c'/2$이다. $0$에서 시작해 $n$번 되풀이하면 $nb = 1$이 좋다. $j = 0$으로 두면 보이려던 두 식이다.

**4단계 (삼각다항식).** $L > 0$이고 $P : \mathbb{R}^k \to \mathbb{R}$가 주기가 $2L$인 실삼각다항식이라 하자. [[trigonometric-approximation-in-several-variables|여러 변수의 삼각다항식에 의한 고른 근사]]의 (2)에 의해 $P$는 $t$에서의 값이 $\cos\langle y, t \rangle$이거나 $\sin\langle y, t \rangle$인 함수의 유한 일차결합이다($y = (\pi/L)q$, $q$의 성분은 정수). 3단계와 (O2)의 (iii)에 의해 $\int_{\mathcal{X}} |f_0 P(T)| < \infty$이고 $\int_{\mathcal{X}} f_0 P(T) = 0$이다.

**5단계 (상자 밖에서 $0$인 함수).** $h : \mathbb{R}^k \to \mathbb{R}$가 연속이고 $A > 0$이며, $|t_i| > A$인 $i$가 있는 모든 $t$에서 $h(t) = 0$이라 하자. $h$는 유계이고($|h|$의 최댓값을 $h_*$라 하자) 따라서 $\int_{\mathcal{X}} |f_0 h(T)| < \infty$이다. $\int_{\mathcal{X}} f_0 h(T) = 0$임을 보인다. $\varepsilon > 0$이라 하자. 1단계를 $g = |f_0|$과 $\varepsilon$에 써서 $B$를 잡고 $L = \max\{A, kB\} + 1$로 두자. $A < L$이므로 [[trigonometric-approximation-in-several-variables|여러 변수의 삼각다항식에 의한 고른 근사]]의 (3)에 의해 주기가 $2L$인 실삼각다항식 $P$가 있어, 모든 $i$에서 $|t_i| \le L$이면 $|h(t) - P(t)| < \varepsilon$이고, $|t_i| > L$인 $i$가 있으면 $|h(t) - P(t)| \le h_* + \varepsilon$이다. 뒤의 경우 $\lVert t \rVert \ge |t_i| > L$이므로 $\tau_{L-1}(t) = 1$이다. 따라서 모든 $t \in \mathbb{R}^k$에서
$$
\begin{aligned}
&|h(t) - P(t)| \\
&\quad \le \varepsilon + (h_* + \varepsilon)\,\tau_{L-1}(t)
\end{aligned}
$$
이다. $L - 1 \ge kB$이므로 1단계에 의해 $\int_{\mathcal{X}} |f_0|\,\tau_{L-1}(T) < \varepsilon$이고, 4단계에 의해
$$
\begin{aligned}
&\Bigl| \int_{\mathcal{X}} f_0 h(T) \Bigr| \\
&\quad = \Bigl| \int_{\mathcal{X}} f_0\,\bigl(h(T) - P(T)\bigr) \Bigr| \\
&\quad \le \varepsilon \int_{\mathcal{X}} |f_0| + (h_* + \varepsilon)\,\varepsilon
\end{aligned}
$$
이다. $\int_{\mathcal{X}} |f_0|$과 $h_*$는 $\varepsilon$과 상관없고 $\varepsilon$은 아무 양수이므로 왼쪽은 $0$이다.

**6단계 (마무리).** $\kappa : \mathbb{R}^k \to \mathbb{R}$가 연속이라 하자. $h$를 $h(t) = \kappa(t)\,e^{-\langle \eta_0, t \rangle}$으로 정하면 $h$는 연속이고 $f_0 h(T) = f\kappa(T)$이다. $\kappa$가 (3)의 마지막 문장의 조건을 만족하면 $h$도 그 조건을 만족하므로 5단계에 의해 $\int_{\mathcal{X}} |f\kappa(T)| < \infty$이고 $\int_{\mathcal{X}} f\kappa(T) = 0$이다.

일반의 $\kappa$에서는 $\int_{\mathcal{X}} |f\kappa(T)| < \infty$라 하고 $\varepsilon > 0$을 잡자. 1단계를 $g = |f\kappa(T)|$에 써서 $B$를 잡고 $\rho = kB$로 두자. $t$에서의 값이 $\kappa(t)(1 - \tau_\rho(t))$인 함수는 연속이고, $|t_i| > \rho + 1$인 $i$가 있으면 $\lVert t \rVert > \rho + 1$이므로 그 값이 $0$이다. 앞 문단에 의해 이 함수를 곱한 적분은 $0$이고
$$
\begin{aligned}
\Bigl| \int_{\mathcal{X}} f\kappa(T) \Bigr| &= \Bigl| \int_{\mathcal{X}} f\kappa(T)\,\tau_\rho(T) \Bigr| \\
&\le \int_{\mathcal{X}} |f\kappa(T)|\,\tau_\rho(T) \\
&< \varepsilon
\end{aligned}
$$
이다. $\varepsilon$은 아무 양수이므로 $\int_{\mathcal{X}} f\kappa(T) = 0$이다.

**4의 증명.** (i) $t \in \mathbb{R}^k$라 하고 $\eta \in H$를 하나 잡자. $\{T = t\}$ 위에서 $e^{\langle \eta, T \rangle}$은 양의 상수 $e^{\langle \eta, t \rangle}$이고 $\sum_{x \in \mathcal{X}} |f(x)|\,e^{\langle \eta, T(x) \rangle} < \infty$이므로 $f$는 $\{T = t\}$ 위에서 절대합가능하다. 자연수 $m$에 대하여 $\kappa_m(s) = \max\{0,\ 1 - m\lVert s - t \rVert\}$로 정한 $\kappa_m : \mathbb{R}^k \to \mathbb{R}$는 연속이고 $0 \le \kappa_m \le \kappa_1$이며, $\kappa_m(t) = 1$이고 $\lVert s - t \rVert \ge 1/m$이면 $\kappa_m(s) = 0$이다. 특히 어떤 상자 밖에서 $0$이므로 (3)에 의해 $\sum_{x \in \mathcal{X}} |f(x)|\,\kappa_1(T(x)) < \infty$이고 $\sum_{x \in \mathcal{X}} f(x)\,\kappa_m(T(x)) = 0$이다.

$\varepsilon > 0$이라 하자. 1단계에서처럼 $\sum_{x \in \mathcal{X} - E} |f(x)|\,\kappa_1(T(x)) < \varepsilon$인 유한집합 $E \subseteq \mathcal{X}$가 있다. $E$의 점 가운데 $T(x) \ne t$인 것은 유한 개이므로, 그런 모든 $x$에서 $1/m \le \lVert T(x) - t \rVert$인 $m$이 있다([[archimedean-property]]의 (3)). 이 $m$에서 $T(x) \ne t$이고 $\kappa_m(T(x)) \ne 0$인 $x$는 $E$에 들지 않으므로, 합을 $\{T = t\}$와 그 밖으로 나누면
$$
\begin{aligned}
&\Bigl| \sum_{x \in \{T = t\}} f(x) \Bigr| \\
&\quad = \Bigl| \sum_{x \in \mathcal{X} - \{T = t\}} f(x)\,\kappa_m(T(x)) \Bigr| \\
&\quad \le \sum_{x \in \mathcal{X} - E} |f(x)|\,\kappa_1(T(x)) \\
&\quad < \varepsilon
\end{aligned}
$$
이다. 따라서 $\sum_{x \in \{T = t\}} f(x) = 0$이다. $T$가 단사이면 $x \in \mathcal{X}$마다 $t = T(x)$로 두어 $f(x) = 0$을 얻는다.

(ii) $f$가 $x_0 \in \mathcal{X}$에서 연속이고 $f(x_0) \ne 0$이라고 가정하자. $-f$도 (3)의 가정을 만족하므로 $f(x_0) > 0$이라 해도 된다. $\delta > 0$이 있어 $\lVert x - x_0 \rVert < \delta$인 모든 $x \in \mathcal{X}$에서 $f(x) > 0$이다. $\kappa(t) = \max\{0,\ 1 - \lVert t - x_0 \rVert/\delta\}$로 두면 $\kappa$는 연속이고 어떤 상자 밖에서 $0$이므로 (3)에 의해 $\int_{\mathcal{X}} f\kappa = 0$이다. 그런데 $\mathcal{X}$의 모든 점에서 $f\kappa \ge 0$이고 $f\kappa$는 $x_0$에서 연속이므로 (O2)의 (iv)에 의해 $f(x_0)\,\kappa(x_0) = f(x_0) = 0$이다. 이것은 모순이다. 따라서 $f$가 연속인 모든 점에서 $f$의 값은 $0$이고, $\{f \ne 0\}$은 $f$가 불연속인 점 전체의 집합에 포함된다. 뒤의 집합은 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (1)에 의해 $\mathcal{X}$의 상자마다 영집합이고, 영집합의 부분집합은 영집합이다([[null-set-in-rn|ℝⁿ 의 영집합]]의 (2)).
:::

## 예시와 반례

:::example[유한 합에서는 다항식의 계수]
$\mathcal{X} = \{0, 1, \dots, n\}$, $T(x) = x$($k = 1$)라 하고, 어떤 열린구간의 모든 $\eta$에서 $\sum_{x=0}^{n} f(x)\,e^{\eta x} = 0$이라 합시다. $r = e^\eta$로 두면 다항식 $f(0) + f(1)r + \cdots + f(n)r^n$이 어떤 열린구간의 모든 $r$에서 $0$입니다. 근이 $n$개보다 많으므로 계수가 모두 $0$이고, (4)의 (i)와 같은 결론입니다.
:::

:::example[같은 값을 갖는 점들의 합만 정해진다]
$\mathcal{X} = \{0, 1\}^2$이고 $T(x) = x(1) + x(2)$라 합시다. $f(0, 1) = 1$, $f(1, 0) = -1$이고 나머지 두 점에서 $f = 0$이면, $T$의 값이 $1$인 두 점의 몫이 지워지므로 모든 $\eta$에서
$$
\sum_{x \in \mathcal{X}} f(x)\,e^{\eta T(x)} = e^{\eta} - e^{\eta} = 0
$$
입니다. $f$는 $0$이 아닙니다. (4)의 (i)가 말하는 것은 $T$의 값마다 모은 합이 $0$이라는 것까지입니다.
:::

:::example[적분 안에서 미분하기]
$\mathcal{X} = \mathbb{Z}_{\ge 0}$, $w(x) = 1/x!$, $S(x) = x$라 합시다. 모든 실수 $\eta$에서
$$
G(\eta) = \sum_{x=0}^{\infty} \frac{e^{\eta x}}{x!} = \exp(e^\eta)
$$
입니다. (2)에 의해 $\sum_{x} x\,e^{\eta x}/x!$는 $G'(\eta) = e^\eta \exp(e^\eta)$입니다. $\lambda = e^\eta$로 두고 양변에 $e^{-\lambda}$을 곱하면 $\sum_x x\,e^{-\lambda}\lambda^x/x! = \lambda$이고, 이것은 포아송 분포의 평균입니다.
:::

:::counterexample[정수인 지수만으로는 부족하다]
$\mathcal{X} = \mathbb{R}$($\mathbb{R}^1$로 읽습니다), $T(t) = t$이고 $f(t) = e^{-t^2/2}\sin(2\pi t)$라 합시다. 모든 실수 $\eta$에서 $\int_{\mathbb{R}} |f(t)|\,e^{\eta t}\,dt$는 유한합니다. $\eta$가 정수이면 $t = u + \eta$로 치환해
$$
\begin{aligned}
&\int_{\mathbb{R}} f(t)\,e^{\eta t}\,dt \\
&\quad = e^{\eta^2/2} \int_{\mathbb{R}} e^{-u^2/2}\sin(2\pi u)\,du \\
&\quad = 0
\end{aligned}
$$
을 얻습니다. $\sin(2\pi(u + \eta)) = \sin(2\pi u)$이고 마지막 적분은 홀함수의 적분이기 때문입니다. $f$는 연속이고 $0$이 아닙니다. 적분이 $0$인 $\eta$가 무한히 많은 것만으로는 결론이 나오지 않습니다.
:::

:::counterexample[지수가 직선 위에서만 움직일 때]
$\mathcal{X} = \{1, 2\}$이고 $T(1) = (1, 0)$, $T(2) = (0, 1)$이라 합시다. $f(1) = 1$, $f(2) = -1$이면 직선 위의 모든 점 $\eta = (a, a)$에서
$$
\begin{aligned}
&f(1)\,e^{\langle \eta, T(1) \rangle} + f(2)\,e^{\langle \eta, T(2) \rangle} \\
&\quad = e^a - e^a = 0
\end{aligned}
$$
입니다. $T$는 단사이지만 $f$는 $0$이 아닙니다. 직선은 $\mathbb{R}^2$에서 열린집합을 포함하지 않으므로 (3)의 가정이 성립하지 않습니다.
:::

## 확인 질문

:::check[(3)의 증명에서 a 를 넓힐 때 한 번에 1 까지 가지 않고 폭을 나누는 까닭은 무엇인가요?]
$\cos(aS)$를 멱급수로 펼쳐 항마다 적분하려면 $|f_0|\,e^{|a||S|}$의 적분이 유한해야 합니다. 가정이 주는 것은 $|f_0|\,e^{c'|S|}$의 적분이 유한하다는 것뿐이고 $c'$은 작을 수 있습니다. 그래서 $c'/2$보다 짧은 걸음으로 여러 번 갑니다. 걸음의 폭이 지금 있는 $a$와 상관없으므로 유한 번에 $1$에 이릅니다.
:::

:::check[연속형에서 f 를 한 점에서만 바꾸면 결론은 어떻게 되나요?]
적분은 그대로이므로 가정도 그대로 성립합니다. 바꾼 점에서 $f$의 값은 $0$이 아닐 수 있지만 그 점에서 $f$는 연속이 아닙니다. (4)의 (ii)는 연속인 점에서만 $f = 0$이라고 말하고, $0$이 아닌 점은 상자마다 영집합이라고 말하므로 어긋나지 않습니다.
:::
