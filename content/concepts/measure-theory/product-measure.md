---
title: 곱 σ-대수와 곱측도
title_en: "Product Sigma-Algebras and Product Measures"
aliases: ["곱측도", "곱 σ-대수", "σ-유한 측도", "가측집합의 자른 면", "product measure", "product sigma-algebra", "sigma-finite measure", "sections of a measurable set"]
kind: theorem
field: measure-theory
msc: ["28A35", "60A10"]
level: grad
summary: "두 가측공간의 직사각형이 생성한 σ-대수를 정하고, 그 원소를 자른 면의 측도가 가측함수라는 것을 π-λ 정리로 보인다. 그 함수를 적분해 σ-유한인 두 측도의 곱측도를 만들고, 직사각형에서의 값이 곱측도를 정한다는 것과 집합대수의 곱확률과의 일치를 증명한다."
requires: [sigma-algebra, measure, generated-sigma-algebra, measurable-function, extended-measurable-function, integral-of-nonnegative-measurable-function, product-of-set-algebra-probabilities, law-of-a-random-variable, set-algebra-probability, operations-on-measurable-functions, pi-lambda-theorem, measure-examples, properties-of-measures, termwise-integration-of-nonnegative-series, markov-inequality-and-null-integral]
proof: full
sources:
  - ref: mathlib4-measure-theoretic-probability
    loc: "MeasureTheory/Measure/Prod.lean:70, :96, :169, :226, :234, :615, :708, :725"
    checked: original
    note: "자른 면의 측도가 가측이라는 것(유한 측도에서 :70), 곱측도의 정의(:169), 자른 면의 적분으로 쓴 값(:226), 직사각형에서의 값(:234), σ-유한일 때의 유일성(:615), 순서 바꾸기(:708, :725)를 견주었다. 출처의 :96 은 σ-유한보다 넓은 s-유한 측도에서 가측성을 보인다. 이 항목은 σ-유한인 경우만 다룬다."
  - ref: moshayedi-lectures-on-probability-theory
    loc: "부록 A 4절 Definition 4.6, Definition 4.8 (p.149), 부록 A 5절 Lemma 5.8 (p.152), 부록 A 9절 Corollary 9.5 (p.158–159)"
    checked: original
    note: "σ-유한과 곱 σ-대수의 정의를 견주었다. 출처의 σ-유한은 증가하는 집합열로 적혀 있고 이 항목의 정의도 그러하다. (3)은 출처 Lemma 5.8 과 같은 사실이다. Corollary 9.5 는 유한 교집합에 닫힌 모임에서 같은 두 측도가 같다는 것으로, (4)의 (ii)의 유일성을 얻는 도구이다. 곱측도를 만드는 일은 mathlib4 쪽을 따랐다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
가측공간과 측도는 [[sigma-algebra|σ-대수와 가측공간]], [[measure|측도와 측도공간]]의 것이고, $\sigma(\mathcal{C})$는 [[generated-sigma-algebra|생성한 σ-대수]]의 것이다. 두 가측공간 사이의 가측함수는 [[measurable-function|가측함수]], $[0, \infty]$ 값 함수의 가측성과 적분은 [[extended-measurable-function|∞ 까지의 값을 갖는 가측함수]]와 [[integral-of-nonnegative-measurable-function|0 이상인 가측함수의 적분]]의 것이다. 자른 면 $D_x$, $D^y$는 [[product-of-set-algebra-probabilities|두 집합대수 확률공간의 곱]], $\mathscr{B}(\mathbb{R}^d)$는 [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 것이다. 아래에서 $(X, \mathcal{M}, \mu)$와 $(Y, \mathcal{N}, \nu)$는 측도공간이다.

**σ-유한.** $\mathcal{M}$의 원소로 된 증가하는 집합열 $(K_j)$가 있어 $\bigcup_{j=1}^{\infty} K_j = X$이고 모든 $j$에서 $\mu(K_j) < \infty$일 때 $\mu$를 **σ-유한**(σ-finite) 측도라 한다.

**곱 σ-대수.** $A \in \mathcal{M}$, $B \in \mathcal{N}$인 $A \times B$를 **직사각형**이라 하고, 직사각형 전체의 집합족이 $X \times Y$ 위에서 생성한 σ-대수를 $\mathcal{M} \otimes \mathcal{N}$으로 쓰고 $\mathcal{M}$과 $\mathcal{N}$의 **곱 σ-대수**라 한다. 집합대수의 곱에서는 같은 기호가 직사각형의 유한 합집합 전체를 뜻했다. 이 강의에서 두 σ-대수 사이의 $\otimes$는 언제나 곱 σ-대수이다.

다음이 성립한다.

1. (σ-유한의 판정) 유한 측도는 σ-유한이다. $\mathcal{M}$의 원소로 된 집합열 $(E_n)$의 합집합이 $X$이고 모든 $n$에서 $\mu(E_n) < \infty$이면, 증가하지 않아도 $\mu$는 σ-유한이다.
2. (자른 면) $D \in \mathcal{M} \otimes \mathcal{N}$이라 하자.
   - (i) 모든 $x \in X$, $y \in Y$에서 $D_x \in \mathcal{N}$이고 $D^y \in \mathcal{M}$이다. $f$가 $X \times Y$ 위의 $\mathcal{M} \otimes \mathcal{N}$-가측인 실숫값 또는 $[0, \infty]$ 값 함수이면, $y$에서의 값이 $f(x, y)$인 함수는 $\mathcal{N}$-가측이고 $x$에서의 값이 $f(x, y)$인 함수는 $\mathcal{M}$-가측이다.
   - (ii) $\nu$가 σ-유한이면 $x$에서의 값이 $\nu(D_x)$인 $[0, \infty]$ 값 함수는 $\mathcal{M}$-가측이다. $\mu$가 σ-유한이면 $y$에서의 값이 $\mu(D^y)$인 함수는 $\mathcal{N}$-가측이다.
3. (두 함수를 묶기) $(Z, \mathcal{K})$가 가측공간이고 $T : Z \to X$, $U : Z \to Y$라 하자. $z$에서의 값이 $(T(z), U(z))$인 함수 $Z \to X \times Y$가 $\mathcal{K}$와 $\mathcal{M} \otimes \mathcal{N}$에 대하여 가측인 것은 정확히 $T$와 $U$가 모두 가측일 때이다.
4. (곱측도) $\mu$와 $\nu$가 σ-유한이라 하자.
   - (i) $D \in \mathcal{M} \otimes \mathcal{N}$에서
     $$
     \begin{aligned}
     &(\mu \times \nu)(D) \\
     &\quad = \int \nu(D_x)\,d\mu(x)
     \end{aligned}
     $$
     로 정한 $\mu \times \nu$는 $(X \times Y, \mathcal{M} \otimes \mathcal{N})$ 위의 σ-유한 측도이고, 모든 직사각형에서 $(\mu \times \nu)(A \times B) = \mu(A)\,\nu(B)$이다. 여기서 $0 \cdot \infty = 0$이다. 이것을 $\mu$와 $\nu$의 **곱측도**(product measure)라 한다.
   - (ii) (하나뿐이다) $\mathcal{M} \otimes \mathcal{N}$ 위의 측도 $\theta$가 모든 직사각형에서 $\theta(A \times B) = \mu(A)\,\nu(B)$이면 $\theta = \mu \times \nu$이다.
   - (iii) (순서를 바꾸기) $(\mu \times \nu)(D) = \int \mu(D^y)\,d\nu(y)$이다.
   - (iv) $(\mu \times \nu)(D) = 0$인 것은 정확히 $\mu$-거의 어디서나 $\nu(D_x) = 0$일 때이다.
5. (유클리드 공간) $k$, $m$이 자연수일 때, $\mathbb{R}^k \times \mathbb{R}^m$의 원소 $(a, b)$에 $(a_1, \dots, a_k, b_1, \dots, b_m)$을 짝짓는 전단사를 $c_{k,m} : \mathbb{R}^k \times \mathbb{R}^m \to \mathbb{R}^{k+m}$이라 하자. $D \subseteq \mathbb{R}^k \times \mathbb{R}^m$이 $\mathscr{B}(\mathbb{R}^k) \otimes \mathscr{B}(\mathbb{R}^m)$의 원소인 것은 정확히 $c_{k,m}(D) \in \mathscr{B}(\mathbb{R}^{k+m})$일 때이다.
6. (집합대수의 곱확률과의 일치) $(X, \mathcal{A}, \mu_0)$, $(Y, \mathcal{B}, \nu_0)$가 [[set-algebra-probability|집합대수 확률공간]]이고, $\mu$가 $\sigma(\mathcal{A})$ 위의 측도로서 $\mathcal{A}$에서 $\mu_0$와 같고, $\nu$가 $\sigma(\mathcal{B})$ 위의 측도로서 $\mathcal{B}$에서 $\nu_0$와 같다고 하자. 직사각형의 유한 합집합 전체의 집합대수를 $\mathcal{R}$라 하면 $\sigma(\mathcal{R}) = \sigma(\mathcal{A}) \otimes \sigma(\mathcal{B})$이고, $\mathcal{R}$의 모든 원소에서 $\mu \times \nu$의 값은 곱확률 $\mu_0 \times \nu_0$의 값과 같다. 여기서 $\mathcal{R}$의 직사각형은 $A \in \mathcal{A}$, $B \in \mathcal{B}$로 만든 것이다.
:::

:::english
Let $(X, \mathcal{M}, \mu)$ and $(Y, \mathcal{N}, \nu)$ be measure spaces. The measure $\mu$ is **σ-finite** if there is an increasing sequence $(K_j)$ in $\mathcal{M}$ with union $X$ and $\mu(K_j) < \infty$ for all $j$. A **rectangle** is a set $A \times B$ with $A \in \mathcal{M}$, $B \in \mathcal{N}$, and the **product σ-algebra** $\mathcal{M} \otimes \mathcal{N}$ is the σ-algebra on $X \times Y$ generated by the rectangles.

1. A finite measure is σ-finite. If $X$ is the union of a sequence $(E_n)$ in $\mathcal{M}$ with $\mu(E_n) < \infty$ for all $n$, then $\mu$ is σ-finite.
2. Let $D \in \mathcal{M} \otimes \mathcal{N}$. (i) All sections satisfy $D_x \in \mathcal{N}$ and $D^y \in \mathcal{M}$. If $f$ is a real-valued or $[0, \infty]$-valued $\mathcal{M} \otimes \mathcal{N}$-measurable function, then $f(x, y)$ is $\mathcal{N}$-measurable as a function of $y$ and $\mathcal{M}$-measurable as a function of $x$. (ii) If $\nu$ is σ-finite, then $\nu(D_x)$ is an $\mathcal{M}$-measurable function of $x$; if $\mu$ is σ-finite, then $\mu(D^y)$ is an $\mathcal{N}$-measurable function of $y$.
3. Let $(Z, \mathcal{K})$ be a measurable space, $T : Z \to X$ and $U : Z \to Y$. The function with value $(T(z), U(z))$ at $z$ is measurable with respect to $\mathcal{K}$ and $\mathcal{M} \otimes \mathcal{N}$ if and only if $T$ and $U$ are measurable.
4. Let $\mu$ and $\nu$ be σ-finite. (i) The function $(\mu \times \nu)(D) = \int \nu(D_x)\,d\mu(x)$ is a σ-finite measure on $\mathcal{M} \otimes \mathcal{N}$ with $(\mu \times \nu)(A \times B) = \mu(A)\,\nu(B)$, where $0 \cdot \infty = 0$; it is the **product measure**. (ii) It is the only measure with these values on rectangles. (iii) $(\mu \times \nu)(D) = \int \mu(D^y)\,d\nu(y)$. (iv) $(\mu \times \nu)(D) = 0$ if and only if $\nu(D_x) = 0$ for $\mu$-almost every $x$.
5. Let $c_{k,m} : \mathbb{R}^k \times \mathbb{R}^m \to \mathbb{R}^{k+m}$ be the bijection sending $(a, b)$ to $(a_1, \dots, a_k, b_1, \dots, b_m)$. A set $D$ is in $\mathscr{B}(\mathbb{R}^k) \otimes \mathscr{B}(\mathbb{R}^m)$ if and only if $c_{k,m}(D) \in \mathscr{B}(\mathbb{R}^{k+m})$.
6. Let $(X, \mathcal{A}, \mu_0)$ and $(Y, \mathcal{B}, \nu_0)$ be probability spaces over algebras of sets, and let $\mu$ on $\sigma(\mathcal{A})$ and $\nu$ on $\sigma(\mathcal{B})$ be measures extending $\mu_0$ and $\nu_0$. If $\mathcal{R}$ is the algebra of finite unions of rectangles $A \times B$ with $A \in \mathcal{A}$, $B \in \mathcal{B}$, then $\sigma(\mathcal{R}) = \sigma(\mathcal{A}) \otimes \sigma(\mathcal{B})$, and $\mu \times \nu$ agrees on $\mathcal{R}$ with the product probability $\mu_0 \times \nu_0$.
:::

## 직관

식빵 한 덩어리의 부피를 재는 방법을 떠올려 봅시다. 얇게 썰어 조각마다 단면의 넓이를 재고, 그 넓이를 써는 방향으로 모두 모으면 됩니다. 곱측도의 정의가 바로 그 일입니다. $D$를 $x$에서 잘라 단면 $D_x$를 얻고, 그 크기 $\nu(D_x)$를 $\mu$로 적분합니다.

이 방법이 통하려면 먼저 단면의 크기가 적분할 수 있는 함수여야 합니다. 직사각형에서는 그 함수가 지시함수의 상수배라 문제가 없습니다. 하지만 곱 σ-대수의 원소는 직사각형에서 몇 번에 걸쳐 만들어졌는지 알 길이 없습니다. 그래서 성질이 성립하는 집합을 통째로 모아 λ-계임을 보이는 π-λ 정리를 씁니다. 같은 정리가, 가로로 썰든 세로로 썰든 답이 같다는 것도 알려 줍니다. 두 방법이 모두 직사각형에서 같은 값을 주는 측도이기 때문입니다.

## 증명

:::idea
직사각형 전체는 π-계이다. 자른 면의 측도가 가측인 $D$ 전체가 λ-계임을 유한 측도에서 보이고, σ-유한인 경우는 유한한 조각으로 줄인 측도의 상한으로 얻는다. 유일성과 순서 바꾸기는 유한한 직사각형의 증가열 위에서 π-λ 정리의 유일성을 쓴다.
:::

:::hint
$x$를 고정하고 $y$에 $(x, y)$를 짝짓는 함수 $Y \to X \times Y$가 가측임을 보이라. 자른 면은 이 함수에 의한 역상이다.
:::

:::hint
(2)의 (ii)에서 여집합으로 갈 때 $\nu(Y) - \nu(D_x)$를 쓰려면 $\nu(Y)$가 유한해야 한다. σ-유한이면 $\nu$를 $L_j$로 축약한 측도부터 다루라.
:::

:::proof
직사각형 전체의 집합족을 $\mathcal{P}$라 하자. $(A \times B) \cap (A' \times B') = (A \cap A') \times (B \cap B')$이므로 $\mathcal{P}$는 π-계이다.

**(1)** 유한 측도에서는 모든 $K_j$를 $X$로 둔다. 둘째 문장에서는 $K_j = \bigcup_{n=1}^{j} E_n$으로 둔다. 이 열은 증가하고 합집합이 $X$이며, [[measure|측도와 측도공간]]의 (4)의 (ii)에 의해 $\mu(K_j) \le \sum_{n=1}^{j} \mu(E_n) < \infty$이다.

**(2)** (i) $x \in X$를 정하고 $\iota_x(y) = (x, y)$인 함수 $\iota_x : Y \to X \times Y$를 생각하자. $\iota_x^{-1}(A \times B)$는 $x \in A$이면 $B$, 아니면 $\emptyset$이므로 [[measurable-function|가측함수]]의 (1)에 의해 $\iota_x$는 가측이다. $D_x = \iota_x^{-1}(D)$이고, $y$에서의 값이 $f(x, y)$인 함수는 $f \circ \iota_x$이며 $\{f \circ \iota_x > a\} = \iota_x^{-1}(\{f > a\})$이다. 따라서 모두 가측이다. $y$를 고정한 쪽도 같다.

(ii) 먼저 $\nu(Y) < \infty$라 하자. $x$에서의 값이 $\nu(D_x)$인 함수가 $\mathcal{M}$-가측인 $D \in \mathcal{M} \otimes \mathcal{N}$ 전체를 $\mathcal{L}$이라 하자. $D = A \times B$이면 이 함수는 $\nu(B)\chi_A$이므로 $\mathcal{P} \subseteq \mathcal{L}$이고, 특히 $X \times Y \in \mathcal{L}$이다. $D \in \mathcal{L}$이면 여집합의 자른 면은 $Y - D_x$이고 그 측도 $\nu(Y) - \nu(D_x)$는 가측인 실숫값 함수이다. $(D_n)$이 $\mathcal{L}$의 원소로 된 서로소인 집합열이면 $(D_n)_x$들도 서로소이고
$$
\nu\Bigl( \Bigl(\bigcup_{n=1}^{\infty} D_n\Bigr)_x \Bigr) = \sum_{n=1}^{\infty} \nu\bigl((D_n)_x\bigr)
$$
이며, 오른쪽은 [[operations-on-measurable-functions|가측함수의 연산과 극한]]의 (5)에 의해 가측이다. 곧 $\mathcal{L}$은 λ-계이고, [[pi-lambda-theorem|π-λ 정리와 유한 측도의 유일성]]의 (2)에 의해 $\mathcal{L} = \mathcal{M} \otimes \mathcal{N}$이다.

$\nu$가 σ-유한이면 정의의 집합열 하나를 $(L_j)$라 하자. [[measure-examples|측도의 예]]의 (6)의 (i)의 축약 $\nu^{L_j}$는 유한 측도이므로 $x$에서의 값이 $\nu(L_j \cap D_x)$인 함수는 가측이다. [[properties-of-measures|측도의 연속성]]의 (1)에 의해 $\nu(D_x)$는 이 값들의 상한이고, [[extended-measurable-function|∞ 까지의 값을 갖는 가측함수]]의 (5)에 의해 가측이다. 둘째 문장은 두 성분을 바꾼 것이다.

**(3)** 묶은 함수를 $V$라 하자. $T$, $U$가 가측이면 $V^{-1}(A \times B) = T^{-1}(A) \cap U^{-1}(B) \in \mathcal{K}$이므로 [[measurable-function|가측함수]]의 (1)에 의해 $V$는 가측이다. 거꾸로 $V$가 가측이면 $T^{-1}(A) = V^{-1}(A \times Y)$이고 $U^{-1}(B) = V^{-1}(X \times B)$이다.

**(4)** $\mu$, $\nu$에 대하여 σ-유한의 정의의 집합열을 각각 $(K_j)$, $(L_j)$라 하자.

(i) $\emptyset$에서 값은 $0$이다. $(D_n)$이 서로소이면 (2)에서처럼 $\nu(D_x) = \sum_n \nu((D_n)_x)$이고, [[termwise-integration-of-nonnegative-series|0 이상인 함수항 급수의 항별 적분]]의 (1)에 의해 적분과 합을 바꿀 수 있으므로 (M2)가 성립한다. $D = A \times B$이면 적분은 $\int \nu(B)\chi_A\,d\mu$이고 [[integral-of-nonnegative-measurable-function|0 이상인 가측함수의 적분]]의 (5)에 의해 $\mu(A)\,\nu(B)$이다. $K_j \times L_j$는 증가한다. $x \in K_i$, $y \in L_l$이고 $j = \max\{i, l\}$이면 $(x, y) \in K_j \times L_j$이므로 합집합은 $X \times Y$이다. 그 측도는 $\mu(K_j)\,\nu(L_j) < \infty$이다.

(ii) $\mathcal{P}$는 $\mathcal{M} \otimes \mathcal{N}$을 생성하는 π-계이고 $K_j \times L_j \in \mathcal{P}$이므로, [[pi-lambda-theorem|π-λ 정리와 유한 측도의 유일성]]의 (4)를 $\mu \times \nu$와 $\theta$에 쓰면 된다.

(iii) 오른쪽을 $\theta(D)$라 하면, 두 성분을 바꾼 (i)에 의해 $\theta$는 측도이고 직사각형에서 $\theta(A \times B) = \nu(B)\,\mu(A)$이다. (ii)에 의해 $\theta = \mu \times \nu$이다.

(iv) [[markov-inequality-and-null-integral|마르코프 부등식과 적분이 0 인 함수]]의 (3)이다.

**(5)** $c = c_{k,m}$이라 하자. $a \in \mathbb{R}^k$, $b \in \mathbb{R}^m$이면 $c^{-1}(R_{c(a, b)}) = R_a \times R_b$이다. $R_e$ 꼴의 집합이 $\mathscr{B}(\mathbb{R}^{k+m})$을 생성하므로([[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 (5)의 (i)) $c$는 가측이고, $c(D)$가 보렐 집합이면 $D = c^{-1}(c(D))$는 곱 σ-대수의 원소이다. 거꾸로 $c^{-1}$의 두 성분은 $\mathbb{R}^{k+m}$의 점에서 앞 $k$개, 뒤 $m$개의 성분을 읽는 함수 $T$, $U$이다. $T^{-1}(R_a)$는 $i \le k$인 $i$에서 $x_i \le a_i$인 점 전체이므로 같은 항목의 (5)의 (i)에 의해 보렐 집합이고, $U$도 같다. 그래서 $T$, $U$는 가측이고 (3)에 의해 $c^{-1}$는 가측이다. $D$가 곱 σ-대수의 원소이면 $c(D) = (c^{-1})^{-1}(D)$는 보렐 집합이다.

**(6)** $\mathcal{R}$의 직사각형은 $\sigma(\mathcal{A}) \otimes \sigma(\mathcal{B})$의 원소이므로 $\sigma(\mathcal{R}) \subseteq \sigma(\mathcal{A}) \otimes \sigma(\mathcal{B})$이다. 거꾸로 $A \times Y \in \sigma(\mathcal{R})$인 $A \subseteq X$ 전체는 $X$ 위의 σ-대수이고 $\mathcal{A}$를 포함하므로 $\sigma(\mathcal{A})$를 포함한다. 같은 방식으로 $B \in \sigma(\mathcal{B})$이면 $X \times B \in \sigma(\mathcal{R})$이다. 두 집합의 교집합이 $A \times B$이므로 반대쪽 포함을 얻는다. $\mu(X) = \nu(Y) = 1$이므로 두 측도는 σ-유한이고, $\mu \times \nu$를 $\mathcal{R}$로 줄인 함수는 서로소인 두 원소에서 더해지며 직사각형에서 $\mu_0(A)\,\nu_0(B)$이다. [[product-of-set-algebra-probabilities|두 집합대수 확률공간의 곱]]의 (3)의 (ii)에 의해 그것은 $\mu_0 \times \nu_0$이다.
:::

## 예시와 반례

:::example[셈측도 두 개의 곱]
$\mathbb{N}$ 위의 셈측도 $\mu^{\sharp}$는 유한 측도가 아니지만 $K_j = \{1, \dots, j\}$로 보아 σ-유한입니다. 한 점 집합 $\{(k, l)\} = \{k\} \times \{l\}$은 직사각형이고 $\mathbb{N} \times \mathbb{N}$은 가산 무한이므로, $\mathscr{P}(\mathbb{N}) \otimes \mathscr{P}(\mathbb{N})$은 $\mathbb{N} \times \mathbb{N}$의 부분집합 전체입니다. $D$의 자른 면 $D_k$는 $k$행에 놓인 원소의 모임이고, $(\mu^{\sharp} \times \mu^{\sharp})(D) = \sum_{k=1}^{\infty} \mu^{\sharp}(D_k)$는 행마다 센 원소의 개수를 더한 것, 곧 $D$의 원소의 개수입니다($D$가 무한집합이면 $\infty$입니다).
:::

:::counterexample[정사각형 꼴에서만 값이 맞는 측도]
$X = Y = \{1, 2\}$이고 $\mu = \nu$가 두 점에 $1/2$씩 주는 확률이라 합시다. $\mu \times \nu$는 네 점에 $1/4$씩 줍니다. 이제 $\theta$를 $(1, 1)$, $(2, 2)$에 $1/4$씩, $(1, 2)$에 $1/2$, $(2, 1)$에 $0$을 주는 확률이라 하면, $A = \emptyset, \{1\}, \{2\}, \{1, 2\}$에서 모두 $\theta(A \times A) = \mu(A)\,\nu(A)$입니다. 그런데 $\theta \ne \mu \times \nu$입니다. 유일성을 얻으려면 두 변을 따로 움직이는 직사각형을 모두 보아야 합니다.
:::

## 확인 질문

:::check[$\mu(A) = 0$이고 $\nu(Y) = \infty$이면 $(\mu \times \nu)(A \times Y)$는 얼마인가?]
$0$입니다. 자른 면의 측도는 $x \in A$에서 $\infty$이고 그 밖에서 $0$인 함수인데, 측도가 $0$인 집합 위의 적분은 값이 $\infty$여도 $0$입니다. (4)의 (i)의 약속 $0 \cdot \infty = 0$이 이 계산과 맞습니다.
:::

:::check[$p \in X$이고 $\mu$가 디랙 측도 $\delta_p$이면 $(\delta_p \times \nu)(D)$는 무엇인가?]
$\delta_p$에 대한 적분은 $p$에서의 값이므로 $\nu(D_p)$입니다. 곧 $D$를 $p$에서 자른 면 하나만 재는 측도입니다.
:::
