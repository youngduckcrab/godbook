---
title: 유한 아벨군 위의 파스발 등식과 합성곱
title_en: Parseval's Identity and Convolution on a Finite Abelian Group
aliases: [유한 아벨군 위의 플랑셰렐 등식, 유한 아벨군 위의 합성곱, Parseval identity on a finite abelian group, Plancherel identity, convolution on a finite abelian group]
kind: theorem
field: combinatorics
msc: ["43A25", "11B30"]
level: undergrad
summary: 유한 아벨군 위의 함수의 제곱의 합과 푸리에 계수의 제곱의 합은 군의 원소의 개수 배만큼만 다르다. 합성곱의 푸리에 변환은 푸리에 변환의 곱이다. 두 지시함수의 합성곱의 값은 덧셈의 표현의 개수이고, 값이 0 이 아닌 곳이 덧셈집합이다.
requires: [fourier-transform-on-finite-abelian-group, group, number-groups, dual-group-of-finite-abelian-group, orthogonality-of-characters-of-abelian-groups, function-space-on-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, sums-over-a-finite-group, sum-over-a-finite-set, finite-sum-of-reals, complex-finite-sum, complex-field, complex-conjugate, modulus-of-complex-number, indicator-function, sumset, number-of-elements-is-unique]
proof: full
sources:
  - ref: green-finite-field-models
    loc: "2. Notation and Basic Definitions, Lemma 2.1, p. 3"
    checked: original
    note: "Lemma 2.1 의 (2)와 (4)가 원소가 p 개인 체 위의 벡터공간에서의 (1)과 (2)이다. 변환의 정의에 켤레가 없지만 정규화가 같아 식의 꼴이 같다. 출처는 증명을 적지 않는다."
  - ref: green-ruzsa-freiman-theorem
    loc: "1. Introduction, Notation and Tools, p. 3–4"
    checked: original
    note: "일반 유한 아벨군에서 플랑셰렐 등식과 합성곱의 변환을 적는다. 변환과 합성곱을 모두 평균으로 정하므로 (1)과 (2)에서 |G| 가 붙는 자리가 다르다."
  - ref: zhang-roth-type-theorems
    loc: "2. Basic Notation and Definitions, 2.2. Analytic Side, pp. 2–3"
    checked: original
    note: "합성곱의 변환과 파스발 등식을 증명 없이 모아 적는다. 이름을 Parseval's identity 라 한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 덧셈 표기로 쓰는 유한 [[group|아벨군]]이라 하자. 지표군 $\widehat{G}$와 $u_G$는 [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]], 푸리에 변환 $\widehat{f}$와 읽는 약속은 [[fourier-transform-on-finite-abelian-group|유한 아벨군 위의 푸리에 변환]], $\mathbb{C}^G$와 한 점의 함수 $e_0$은 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]], 지시함수 $\chi_A$는 [[indicator-function|지시함수]], $A + B$와 $-B$, $x + A$는 [[sumset|덧셈집합]]의 것이다.

**합성곱.** $f, g \in \mathbb{C}^G$일 때 $x \in G$에서의 값이
$$
(f \ast g)(x) = \sum_{y \in G} f(y)\,g(x - y)
$$
인 함수 $f \ast g \in \mathbb{C}^G$를 $f$와 $g$의 **합성곱**(convolution)이라 한다. 다른 종류의 함수에 대한 합성곱과 구별해야 하면 **유한 아벨군 위의 합성곱**이라 한다. 앞에 $\frac{1}{|G|}$을 곱하지 않는다.

다음이 성립한다. 아래에서 $f, g, h \in \mathbb{C}^G$이고 $A, B \subseteq G$이다.

1. (**파스발 등식**)
   $$
   \begin{aligned}
   \sum_{\lambda \in \widehat{G}} \widehat{f}(\lambda)\,\overline{\widehat{g}(\lambda)} &= |G| \sum_{x \in G} f(x)\,\overline{g(x)}, \\
   \sum_{\lambda \in \widehat{G}} |\widehat{f}(\lambda)|^2 &= |G| \sum_{x \in G} |f(x)|^2
   \end{aligned}
   $$
   이다. 특히 $\sum_{\lambda \in \widehat{G}} |\widehat{\chi_A}(\lambda)|^2 = |G|\,|A|$이다.
2. (합성곱의 변환) 모든 $\lambda \in \widehat{G}$에서 $\widehat{f \ast g}(\lambda) = \widehat{f}(\lambda)\,\widehat{g}(\lambda)$이다.
3. (합성곱의 계산 법칙) $f \ast g = g \ast f$, $(f \ast g) \ast h = f \ast (g \ast h)$, $e_0 \ast f = f$이다. 또 $\sum_{x \in G} (f \ast g)(x) = \bigl(\sum_{x \in G} f(x)\bigr)\bigl(\sum_{x \in G} g(x)\bigr)$이다.
4. (표현의 개수) 모든 $x \in G$에서
   $$
   \begin{aligned}
   &(\chi_A \ast \chi_B)(x) \\
   &\quad = |\{(a, b) \in A \times B : a + b = x\}|, \\
   &(\chi_A \ast \chi_{-B})(x) \\
   &\quad = |\{(a, b) \in A \times B : a - b = x\}|
   \end{aligned}
   $$
   이다. 따라서 $A + B = \{x \in G : (\chi_A \ast \chi_B)(x) \ne 0\}$이다. 또 모든 $\lambda \in \widehat{G}$에서 $\widehat{\chi_{-B}}(\lambda) = \overline{\widehat{\chi_B}(\lambda)}$이다.
5. (곱의 변환) 점마다 곱 $fg$에 대하여, 모든 $\lambda \in \widehat{G}$에서
   $$
   \widehat{fg}(\lambda) = \frac{1}{|G|} \sum_{\rho \in \widehat{G}} \widehat{f}(\rho)\,\widehat{g}(\overline{\rho}\lambda)
   $$
   이다.
:::

:::english
Let $G$ be a finite abelian group written additively. The character group $\widehat{G}$ and $u_G$ are as in the entry on the character group of a finite abelian group, the Fourier transform $\widehat{f}$ and the reading convention are as in the entry on the Fourier transform on a finite abelian group, $\mathbb{C}^G$ and the one-point function $e_0$ are as in the entry on function spaces on a finite set, the indicator function $\chi_A$ is as in the entry on indicator functions, and $A + B$, $-B$, $x + A$ are as in the entry on sumsets.

**Convolution.** For $f, g \in \mathbb{C}^G$, the function $f \ast g \in \mathbb{C}^G$ whose value at $x \in G$ is
$$
(f \ast g)(x) = \sum_{y \in G} f(y)\,g(x - y)
$$
is called the **convolution** of $f$ and $g$. When it has to be distinguished from the convolution of other kinds of functions, it is called the **convolution on a finite abelian group**. No factor $\frac{1}{|G|}$ is put in front.

The following hold. Below, $f, g, h \in \mathbb{C}^G$ and $A, B \subseteq G$.

1. (**Parseval's identity**)
   $$
   \begin{aligned}
   \sum_{\lambda \in \widehat{G}} \widehat{f}(\lambda)\,\overline{\widehat{g}(\lambda)} &= |G| \sum_{x \in G} f(x)\,\overline{g(x)}, \\
   \sum_{\lambda \in \widehat{G}} |\widehat{f}(\lambda)|^2 &= |G| \sum_{x \in G} |f(x)|^2.
   \end{aligned}
   $$
   In particular $\sum_{\lambda \in \widehat{G}} |\widehat{\chi_A}(\lambda)|^2 = |G|\,|A|$.
2. (Transform of a convolution) For all $\lambda \in \widehat{G}$, $\widehat{f \ast g}(\lambda) = \widehat{f}(\lambda)\,\widehat{g}(\lambda)$.
3. (Laws of convolution) $f \ast g = g \ast f$, $(f \ast g) \ast h = f \ast (g \ast h)$, and $e_0 \ast f = f$. Moreover $\sum_{x \in G} (f \ast g)(x) = \bigl(\sum_{x \in G} f(x)\bigr)\bigl(\sum_{x \in G} g(x)\bigr)$.
4. (Number of representations) For all $x \in G$,
   $$
   \begin{aligned}
   &(\chi_A \ast \chi_B)(x) \\
   &\quad = |\{(a, b) \in A \times B : a + b = x\}|, \\
   &(\chi_A \ast \chi_{-B})(x) \\
   &\quad = |\{(a, b) \in A \times B : a - b = x\}|.
   \end{aligned}
   $$
   Hence $A + B = \{x \in G : (\chi_A \ast \chi_B)(x) \ne 0\}$. Moreover, for all $\lambda \in \widehat{G}$, $\widehat{\chi_{-B}}(\lambda) = \overline{\widehat{\chi_B}(\lambda)}$.
5. (Transform of a product) For the pointwise product $fg$ and all $\lambda \in \widehat{G}$,
   $$
   \widehat{fg}(\lambda) = \frac{1}{|G|} \sum_{\rho \in \widehat{G}} \widehat{f}(\rho)\,\widehat{g}(\overline{\rho}\lambda).
   $$
:::

## 직관

주사위 두 개를 던져 눈의 합이 $7$이 되는 경우를 셀 때, 첫째 주사위의 눈 $y$를 정하면 둘째 눈은 $7 - y$로 정해집니다. 가능한 $y$마다 하나씩 세어 더한 것이 합성곱입니다. 두 집합의 지시함수로 하면 $x$를 $a + b$로 쓰는 방법의 수가 나오고, 방법이 하나라도 있는 $x$가 모인 것이 덧셈집합입니다.

지표는 덧셈을 곱셈으로 바꿉니다. $\lambda(a + b) = \lambda(a)\lambda(b)$이므로, 합으로 엮인 두 변수가 지표를 거치면 따로 떨어집니다. 그래서 합성곱처럼 얽힌 합이 푸리에 변환에서는 계수끼리의 곱이 됩니다. 덧셈집합의 문제에 푸리에 변환을 쓰는 까닭이 이것입니다.

파스발 등식은 전체의 크기를 관리해 줍니다. 원소가 $|A|$개인 집합의 계수를 제곱해 모두 더하면 정확히 $|G|\,|A|$입니다. 자명한 지표가 그 가운데 $|A|^2$을 쓰므로 나머지 지표에 남는 몫은 $|A|(|G| - |A|)$입니다. 큰 계수가 여러 개 있을 수 없다는 어림도, 한 계수가 어느 정도는 크다는 어림도 이 등식에서 시작합니다.

## 증명

:::idea
푸리에 변환의 정의를 넣고 합의 순서를 바꾸면, 지표에 대한 안쪽 합이 직교 관계로 거의 모두 지워진다. 합성곱에서는 $\lambda(x) = \lambda(y)\lambda(x - y)$로 지표를 둘로 쪼갠다.
:::

:::hint
$\widehat{f}(\lambda)\,\overline{\widehat{g}(\lambda)}$를 $G \times G$ 위의 합으로 풀어 쓰면 $\lambda$에 대한 합은 $\sum_{\lambda} \overline{\lambda(x)}\,\lambda(y)$이다. 이 값은 언제 $0$이 아닌가?
:::

:::hint
(3)의 법칙은 직접 계산하지 않아도 된다. 푸리에 변환이 단사라는 것과 (2)를 함께 쓴다.
:::

:::proof
합의 성질의 번호는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다.

**(1)** 켤레는 합과 곱을 지키고 $\overline{\overline{z}} = z$이므로([[complex-conjugate|켤레복소수]]의 (1), (2)와 합의 성질 (5)의 (i)) $\overline{\widehat{g}(\lambda)} = \sum_{y \in G} \overline{g(y)}\,\lambda(y)$이다. 합의 성질 (10), (9), (6)의 (i)에 의해
$$
\begin{aligned}
&\sum_{\lambda \in \widehat{G}} \widehat{f}(\lambda)\,\overline{\widehat{g}(\lambda)} \\
&\quad = \sum_{x \in G} \sum_{y \in G} f(x)\,\overline{g(y)} \\
&\qquad\quad \cdot \sum_{\lambda \in \widehat{G}} \overline{\lambda(x)}\,\lambda(y)
\end{aligned}
$$
이다. [[orthogonality-of-characters-of-abelian-groups|아벨군의 지표의 직교 관계]]의 (3)에 의해 $\lambda$에 대한 합은 $x = y$이면 $|G|$, $x \ne y$이면 $0$이다. 따라서 $y$에 대한 합은 $y = x$인 항만 남아(합의 성질 (4)의 (iv)) $|G|\,f(x)\,\overline{g(x)}$이고, $|G|$를 밖으로 내면 첫 식이다. $g = f$로 두면 $z\overline{z} = |z|^2$이므로([[modulus-of-complex-number|복소수의 절댓값]]의 (2)) 둘째 식을 얻는다. 실수 항의 합은 복소수로 읽어도 같은 수이다([[complex-finite-sum|복소수의 유한 합]]의 (6)). $|\chi_A(x)|^2 = \chi_A(x)$이고 $\sum_{x \in G} \chi_A(x) = |A|$이므로 마지막 식을 얻는다.

**(2)** $\lambda(x) = \lambda(y)\lambda(x - y)$이므로 합의 순서를 바꾸면(합의 성질 (9))
$$
\begin{aligned}
&\widehat{f \ast g}(\lambda) \\
&\quad = \sum_{x \in G} \sum_{y \in G} f(y)\,g(x - y)\,\overline{\lambda(x)} \\
&\quad = \sum_{y \in G} f(y)\,\overline{\lambda(y)} \\
&\qquad\quad \cdot \sum_{x \in G} g(x - y)\,\overline{\lambda(x - y)}
\end{aligned}
$$
이다. [[sums-over-a-finite-group|유한군 위의 합의 바꿔 쓰기]]의 (1)에 의해 $x$에 대한 합은 모든 $y$에서 $\widehat{g}(\lambda)$이다. 이것을 밖으로 내면 $\widehat{f}(\lambda)\,\widehat{g}(\lambda)$이다.

**(3)** (2)에 의해 $f \ast g$와 $g \ast f$의 푸리에 변환은 둘 다 $\widehat{f}\,\widehat{g}$이고, $(f \ast g) \ast h$와 $f \ast (g \ast h)$의 푸리에 변환은 둘 다 $\widehat{f}\,\widehat{g}\,\widehat{h}$이다. $\widehat{e_0}(\lambda) = \overline{\lambda(0)} = 1$이므로 $e_0 \ast f$의 푸리에 변환은 $\widehat{f}$이다. 푸리에 변환이 같은 두 함수는 같다([[fourier-transform-on-finite-abelian-group|유한 아벨군 위의 푸리에 변환]]의 (1)). 마지막 식은 (2)에서 $\lambda = u_G$로 둔 것이다(같은 항목의 (3)).

**(4)** $\chi_A(y)\,\chi_B(x - y)$는 $y \in A$이고 $x - y \in B$이면 $1$, 아니면 $0$이다. 따라서 $(\chi_A \ast \chi_B)(x)$는 $\{y \in A : x - y \in B\}$의 원소의 개수이다. $y$를 $(y, x - y)$로 보내는 함수는 이 집합에서 $\{(a, b) \in A \times B : a + b = x\}$로의 전단사이고, 그 역함수는 $(a, b)$를 $a$로 보낸다. 이것이 첫 식이다. $B$ 대신 $-B$를 넣으면 $(a, b)$를 $(a, -b)$로 보내는 전단사에 의해 둘째 식을 얻는다. $x \in A + B$인 것은 $a + b = x$인 $(a, b) \in A \times B$가 있는 것이므로, 그 개수가 $0$이 아닌 것과 같다. $\chi_{-B}(x) = \chi_B(-x)$이므로 유한 아벨군 위의 푸리에 변환의 (4)의 (iii), (iv)에 의해 $\widehat{\chi_{-B}}(\lambda) = \widehat{\chi_B}(\overline{\lambda}) = \overline{\widehat{\chi_B}(\lambda)}$이다.

**(5)** 역변환 공식(유한 아벨군 위의 푸리에 변환의 (2))으로 $f(x)$를 바꾸어 쓰고 합의 순서를 바꾸면
$$
\begin{aligned}
&\widehat{fg}(\lambda) \\
&\quad = \frac{1}{|G|} \sum_{\rho \in \widehat{G}} \widehat{f}(\rho) \\
&\qquad\quad \cdot \sum_{x \in G} \rho(x)\,g(x)\,\overline{\lambda(x)}
\end{aligned}
$$
이고, 안쪽 합은 같은 항목의 (4)의 (ii)에 의해 $\widehat{g}(\overline{\rho}\lambda)$이다.
:::

## 예시와 반례

:::example[법 5의 정수의 세 원소짜리 집합]
$G = \mathbb{Z}_5$, $A = \{[0], [1], [3]\}$이라 합시다. $A \times A$의 아홉 쌍의 합은 $[0], [1], [3], [1], [2], [4], [3], [4], [1]$이므로 $\chi_A \ast \chi_A$의 $[0], [1], [2], [3], [4]$에서의 값은 차례로 $1, 3, 1, 2, 2$입니다. 이 값의 합은 $9 = |A|^2$이고 (3)의 마지막 식과 맞습니다. 모든 값이 $0$이 아니므로 $A + A = \mathbb{Z}_5$입니다.
:::

:::example[파스발 등식이 정해 주는 평균]
$|G| \ge 2$이고 $A \subseteq G$라 합시다. $u_G$가 아닌 지표 $|G| - 1$개에서 $|\widehat{\chi_A}(\lambda)|^2$의 평균은 (1)에 의해 $\frac{|A|(|G| - |A|)}{|G| - 1}$입니다. $\mathbb{Z}_7$에서 $A = \{[1], [2], [4]\}$이면 이 평균은 $\frac{3 \cdot 4}{6} = 2$입니다. $A$의 원소에 $[2]$를 곱하면 다시 $A$가 되므로 $\lambda_1, \lambda_2, \lambda_4$에서의 계수가 같고, 켤레를 취하면 나머지 셋에서의 계수입니다. 따라서 여섯 계수의 절댓값은 모두 $\sqrt{2}$입니다.
:::

:::counterexample[합성곱과 점마다 곱]
$\widehat{fg}$는 $\widehat{f}\,\widehat{g}$가 아닐 수 있습니다. $G = \mathbb{Z}_2$, $f = g = \chi_{\mathbb{Z}_2}$이면 $fg = \chi_{\mathbb{Z}_2}$이므로 $\widehat{fg}(u_G) = 2$인데 $\widehat{f}(u_G)\,\widehat{g}(u_G) = 4$입니다. $\widehat{f}\,\widehat{g}$를 푸리에 변환으로 갖는 것은 합성곱이고, 이 경우 $f \ast g$는 값이 늘 $2$인 함수입니다.
:::

## 확인 질문

:::check[$f$가 한 점의 함수 $e_a$이면 $e_a \ast g$는 어떤 함수일까요?]
$(e_a \ast g)(x) = g(x - a)$입니다. 합에서 $y = a$인 항만 남기 때문입니다. 곧 $e_a$와의 합성곱은 $g$를 $a$만큼 옮긴 것이고, (2)는 이때 $\widehat{e_a}(\lambda) = \overline{\lambda(a)}$를 곱하는 것이 됩니다.
:::

:::check[$A$가 공집합도 아니고 $G$ 전체도 아니면, $\widehat{\chi_A}(\lambda) \ne 0$이고 $\lambda \ne u_G$인 지표가 반드시 있을까요?]
있습니다. $u_G$가 아닌 지표에서의 $|\widehat{\chi_A}(\lambda)|^2$의 합은 $|G|\,|A| - |A|^2 = |A|(|G| - |A|)$이고, 이 수는 양수입니다.
:::
