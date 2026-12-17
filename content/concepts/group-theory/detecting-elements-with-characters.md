---
title: 지표로 원소를 골라내기
title_en: Detecting an Element with Characters
aliases: [지표로 골라내기, 지표에 의한 전개, 유한 아벨군 위의 함수의 지표 전개, detecting elements with characters, character expansion]
kind: theorem
field: group-theory
msc: ["20C15", "43A40"]
level: undergrad
summary: 유한 아벨군 G 의 두 원소 a, g 에서, 지표마다 a 에서의 값의 켤레와 g 에서의 값을 곱해 더하고 |G| 로 나눈 수는 g = a 일 때 1, 아닐 때 0 이다. 그래서 유한집합 위의 수를 G 의 한 원소로 가는 것만 골라 더한 합을 지표를 곱한 합들로 쓸 수 있다. G 위의 복소수값 함수는 지표들의 일차결합으로 하나뿐인 방법으로 쓰이고, 계수는 함수와 지표의 켤레를 곱한 평균이다.
requires: [group, complex-field, complex-conjugate, function-space-on-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, dual-group-of-finite-abelian-group, orthogonality-of-characters-of-abelian-groups, number-groups, integers-modulo-n, characters-of-finite-abelian-groups, complex-orthonormal-examples, power-of-a-complex-number, roots-of-unity, order-of-an-element]
proof: full
sources:
  - ref: avigad-morris-dirichlet-character
    loc: "3.2절 Group characters, main.tex:279 (p.16), main.tex:293 (p.16)"
    checked: original
    note: "출처(main.tex:279, p.16)는 직교 관계로 'finite Fourier analysis' 를 할 수 있다고 하며, f : G → ℂ 의 'Fourier transform' 을 f̂(χ) = Σ_g f(g)χ(g) 로 정의하고 f = (1/|G|)Σ_χ f̂(χ)χ 라 적은 뒤 'any function from G to the complex numbers can be written as a linear combination of characters' 라 한다. 이 정의 그대로 계산하면 (1/|G|)Σ_χ f̂(χ)χ(h) = (1/|G|)Σ_g f(g)Σ_χ χ(gh) 이고, 직교 관계에 의해 이것은 f(h⁻¹) 이다. f̂ 의 정의에 켤레가 빠져 있어, f̂(χ) = Σ_g f(g) conj χ(g) 로 두어야 이 등식이 f(h) 를 준다. 이 항목의 (3)이 켤레를 넣은 꼴이고, 계수 c_λ 에 |G| 의 역수가 들어간 것이 출처와 다르다. 이 항목은 기호 f̂ 를 쓰지 않는다. 출처(main.tex:293)는 Corollary 3.5 에 이어 'This corollary will enable us to focus on the residue class of m modulo k' 라 한다. 이 항목의 (1), (2)가 그 쓰임을 진술로 적은 것이다. 반례 '골라내는 식에서 켤레를 빼면 다른 원소가 골라진다'는 위의 계산, 곧 켤레가 없는 출처의 f̂ 로 되돌리면 h 가 아니라 h⁻¹ 에서의 값이 나온다는 것과 같은 발상이다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "5장 Representation Theory of Finite Abelian Groups over C, Exercise 5.8, Exercise 5.9 (p.26)"
    checked: original
    note: "출처 Exercise 5.8(p.26)은 ℤ/nℤ 위의 함수 f 에 f̂(q) = (1/n)Σ_{k=0}^{n−1} f(k)χ_q(−k) 를 정의하고 f(k) = Σ_{q=0}^{n−1} f̂(q)χ_q(k) 와 (1/n)Σ|f(k)|² = Σ|f̂(q)|² 를 보이게 한다. Exercise 5.9(p.26)는 {χ_k} 가 정규직교 기저임을 보이고 f = Σ c_χ χ 의 계수를 내적으로 계산해 앞 연습문제와 견주게 한다. 순환군에서 이 항목의 (3)과 같은 내용이다(χ_q(−k) 가 conj χ_q(k) 이다). 예시 '원소가 넷인 순환군에서 한 원소 골라내기'와 '함수 하나의 전개'는 이 두 연습문제의 ℤ/nℤ 에서 n = 4, n = 2 인 경우와 같은 대상이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 꼬리 어림 증명 통독, 예의 수치와 출처 인용 대조"
updated: 2026-12-17
---

:::statement
$G$는 유한 아벨군이고 $e$가 그 항등원이다. 지표군 $\widehat{G}$는 [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]]의 것이고, 켤레 $\overline{z}$는 [[complex-conjugate|켤레복소수]], 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]]의 것이다. $\mathbb{C}^G$와 그 연산은 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]에서 $F = \mathbb{C}$로 둔 것이고, 합 $\sum_{x \in X}$와 $\mathbb{C}^G$에서의 합 $\sum_{\lambda \in \widehat{G}}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. 아래의 $\frac{1}{|G|}$은 복소수 $\iota(|G|)^{-1}$이다.

다음이 성립한다.

1. (한 원소 골라내기) $a, g \in G$이면
   $$
   \begin{aligned}
   &\frac{1}{|G|} \sum_{\lambda \in \widehat{G}} \overline{\lambda(a)}\,\lambda(g) \\
   &\quad = \begin{cases} 1 & (g = a), \\ 0 & (g \ne a) \end{cases}
   \end{aligned}
   $$
   이다.
2. (유한집합 위의 합에서 골라내기) $X$가 유한집합이고 $p : X \to G$와 $t : X \to \mathbb{C}$가 함수이며 $a \in G$라 하자. $X_a = \{x \in X : p(x) = a\}$로 두면($X_a$는 공집합일 수 있다)
   $$
   \begin{aligned}
   &\sum_{x \in X_a} t(x) \\
   &\quad = \frac{1}{|G|} \sum_{\lambda \in \widehat{G}} \overline{\lambda(a)} \\
   &\qquad \cdot \sum_{x \in X} \lambda(p(x))\,t(x)
   \end{aligned}
   $$
   이다. 오른쪽은 $\lambda$에서의 값이 $\overline{\lambda(a)} \sum_{x \in X} \lambda(p(x))\,t(x)$인 함수 $\widehat{G} \to \mathbb{C}$의 합에 $\iota(|G|)^{-1}$을 곱한 것이다.
3. (지표에 의한 전개) $f \in \mathbb{C}^G$이고 $\lambda \in \widehat{G}$마다
   $$
   c_\lambda = \frac{1}{|G|} \sum_{g \in G} f(g)\,\overline{\lambda(g)}
   $$
   로 두면, $\mathbb{C}^G$에서
   $$
   f = \sum_{\lambda \in \widehat{G}} c_\lambda \lambda
   $$
   이다. 곧 모든 $h \in G$에서 $f(h) = \sum_{\lambda \in \widehat{G}} c_\lambda \lambda(h)$이다. 거꾸로 $d : \widehat{G} \to \mathbb{C}$가 함수이고 $\mathbb{C}^G$에서 $f = \sum_{\lambda \in \widehat{G}} d(\lambda)\lambda$이면, 모든 $\lambda \in \widehat{G}$에서 $d(\lambda) = c_\lambda$이다.
:::

:::english
Let $G$ be a finite abelian group with identity $e$. The character group $\widehat{G}$, complex conjugation, $\iota$ and the reading convention, $\mathbb{C}^G$ with its operations, and sums over finite sets (also in $\mathbb{C}^G$) are those of the corresponding entries. Below, $\frac{1}{|G|}$ is the complex number $\iota(|G|)^{-1}$.

The following hold.

1. (Detecting one element) For $a, g \in G$,
   $$
   \begin{aligned}
   &\frac{1}{|G|} \sum_{\lambda \in \widehat{G}} \overline{\lambda(a)}\,\lambda(g) \\
   &\quad = \begin{cases} 1 & (g = a), \\ 0 & (g \ne a). \end{cases}
   \end{aligned}
   $$
2. (Detecting in a sum over a finite set) Let $X$ be a finite set, $p : X \to G$ and $t : X \to \mathbb{C}$ functions, and $a \in G$. With $X_a = \{x \in X : p(x) = a\}$ (possibly empty),
   $$
   \begin{aligned}
   &\sum_{x \in X_a} t(x) \\
   &\quad = \frac{1}{|G|} \sum_{\lambda \in \widehat{G}} \overline{\lambda(a)} \\
   &\qquad \cdot \sum_{x \in X} \lambda(p(x))\,t(x).
   \end{aligned}
   $$
   The right side is $\iota(|G|)^{-1}$ times the sum of the function $\widehat{G} \to \mathbb{C}$ whose value at $\lambda$ is $\overline{\lambda(a)} \sum_{x \in X} \lambda(p(x))\,t(x)$.
3. (Expansion in characters) For $f \in \mathbb{C}^G$ and $\lambda \in \widehat{G}$ put
   $$
   c_\lambda = \frac{1}{|G|} \sum_{g \in G} f(g)\,\overline{\lambda(g)}.
   $$
   Then $f = \sum_{\lambda \in \widehat{G}} c_\lambda \lambda$ in $\mathbb{C}^G$, that is, $f(h) = \sum_{\lambda \in \widehat{G}} c_\lambda \lambda(h)$ for all $h \in G$. Conversely, if $d : \widehat{G} \to \mathbb{C}$ is a function with $f = \sum_{\lambda \in \widehat{G}} d(\lambda)\lambda$ in $\mathbb{C}^G$, then $d(\lambda) = c_\lambda$ for all $\lambda \in \widehat{G}$.
:::

## 직관

(1)의 왼쪽을 $g$의 함수로 보면 $a$에서 $1$, 다른 곳에서 $0$인 함수, 곧 한 점 $a$의 지시함수입니다. 그런데 왼쪽은 지표 $\lambda$들에 수 $\overline{\lambda(a)}$를 곱해 더한 것입니다. 그래서 "한 점의 지시함수는 지표들의 일차결합"이고, 지표는 곱셈을 잘 지키는 함수이므로 지시함수보다 다루기 쉽습니다.

(2)는 이것을 합 안에 넣은 것입니다. 수 $t(x)$들 가운데 $p(x) = a$인 것만 더하고 싶을 때, 조건을 거는 대신 $t(x)$에 $\lambda(p(x))$를 곱해 모두 더하는 합을 지표마다 만들고, 그 합들에 $\overline{\lambda(a)}$를 곱해 평균을 냅니다. 뒤 단원에서 $X$는 어떤 범위의 정수, $p$는 정수를 법 $q$의 잉여류로 보내는 함수, $t(x)$는 정수마다 정한 수가 됩니다. 그러면 "법 $q$로 $a$와 합동인 정수만 더한 합"이 지표를 곱한 합들로 바뀝니다.

(3)은 모든 함수가 지표의 일차결합이라는 것입니다. 지표가 $|G|$개이고 $\mathbb{C}^G$가 $|G|$차원이므로, 지표들이 일차독립이라는 것(직교 관계)에서 기대할 수 있는 결론입니다. 이 항목은 차원을 세지 않고 (1)로 직접 전개를 확인합니다.

## 증명

:::idea
(1)은 직교 관계의 (3)을 $\iota(|G|)$로 나눈 것입니다. (2)는 오른쪽의 두 합의 순서를 바꾸어 $x$마다 (1)의 식이 나오게 하고, (1)의 값이 $1$인 $x$, 곧 $X_a$의 원소만 남깁니다. (3)은 전개의 $h$에서의 값을 계산해 (2)의 꼴로 바꾸고, 유일성은 직교 관계의 (4)로 계수를 꺼냅니다.
:::

:::hint
- 두 유한집합 위의 반복 합은 순서를 바꿀 수 있습니다([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (9)).
- 상수를 합 안팎으로 옮기는 것은 같은 항목의 (6)의 (i)입니다.
- $X$를 $X_a$와 $X - X_a$로 나누는 것은 같은 항목의 (7)의 (ii)입니다.
:::

:::proof
아래에서 $N = \iota(|G|)$로 쓴다. $|G| \ge 1$이므로 $N \ne 0$이다([[complex-field|복소수체]]의 (2)의 (i)). 합의 성질의 번호는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이고, 체 $\mathbb{C}$는 환이므로 그 (6)의 (i)을 쓸 수 있다.

**1의 증명.** [[orthogonality-of-characters-of-abelian-groups|아벨군의 지표의 직교 관계]]의 (3)을 $g$ 자리에 $a$, $h$ 자리에 $g$를 넣어 쓰면 $\sum_{\lambda} \overline{\lambda(a)}\,\lambda(g)$는 $a = g$이면 $N$, 아니면 $0$이다. 양변에 $N^{-1}$을 곱하면 (1)이다.

**2의 증명.** $x \in X$마다 $\delta(x) = N^{-1}\sum_{\lambda} \overline{\lambda(a)}\,\lambda(p(x))$로 두면, (1)을 $g = p(x)$에 써서 $x \in X_a$이면 $\delta(x) = 1$, $x \in X - X_a$이면 $\delta(x) = 0$이다.

오른쪽을 계산한다. (6)의 (i)로 $\overline{\lambda(a)}$를 안쪽 합으로 넣고, 다시 (6)의 (i)로 $N^{-1}$을 바깥 합 안으로 넣으면
$$
\begin{aligned}
&N^{-1} \sum_{\lambda \in \widehat{G}} \overline{\lambda(a)} \sum_{x \in X} \lambda(p(x))\,t(x) \\
&\quad = \sum_{\lambda \in \widehat{G}} \sum_{x \in X} N^{-1}\,\overline{\lambda(a)}\,\lambda(p(x))\,t(x)
\end{aligned}
$$
이다. (9)에 의해 두 합의 순서를 바꾸고, (6)의 (i)로 $t(x)$와 $N^{-1}$을 안쪽 합 밖으로 꺼내면 이것은
$$
\begin{aligned}
&\sum_{x \in X} t(x)\,N^{-1} \sum_{\lambda \in \widehat{G}} \overline{\lambda(a)}\,\lambda(p(x)) \\
&\quad = \sum_{x \in X} t(x)\,\delta(x)
\end{aligned}
$$
이다. (7)의 (ii)에 의해 이 합은 $X_a$ 위의 합과 $X - X_a$ 위의 합의 합이다. $X_a$ 위에서는 $t(x)\delta(x) = t(x)$이고, $X - X_a$ 위에서는 $t(x)\delta(x) = 0$이므로 (4)의 (iii)에 의해 그 합은 $0$이다. 따라서 오른쪽은 $\sum_{x \in X_a} t(x)$이다.

**3의 증명.** *전개.* $h \in G$를 하나 정한다. $h$에서의 값을 읽는 함수 $\mathbb{C}^G \to \mathbb{C}$는 덧셈군 사이의 준동형이므로([[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 연산은 값마다 한다) (5)의 (i)에 의해 $\bigl(\sum_{\lambda} c_\lambda \lambda\bigr)(h) = \sum_{\lambda} c_\lambda \lambda(h)$이다. $c_\lambda$의 정의를 넣고 (6)의 (i)과 (9)로 합의 순서를 바꾸면
$$
\begin{aligned}
&\sum_{\lambda \in \widehat{G}} c_\lambda \lambda(h) \\
&\quad = \sum_{g \in G} f(g)\,N^{-1} \sum_{\lambda \in \widehat{G}} \lambda(h)\,\overline{\lambda(g)}
\end{aligned}
$$
이다. 곱의 교환법칙으로 $\lambda(h)\,\overline{\lambda(g)} = \overline{\lambda(g)}\,\lambda(h)$이므로, (1)을 $a = g$, $g = h$에 쓰면 안쪽의 $N^{-1}\sum_{\lambda}$는 $g = h$일 때 $1$, 아닐 때 $0$이다. (4)의 (iv)에 의해 오른쪽은 $g = h$인 항 $f(h)$만 남는다. 따라서 모든 $h$에서 값이 같고, $\mathbb{C}^G$에서 $f = \sum_{\lambda} c_\lambda \lambda$이다.

*유일성.* $f = \sum_{\lambda} d(\lambda)\lambda$라 하고 $\lambda' \in \widehat{G}$를 하나 정한다. 위와 같이 값을 읽으면 모든 $g$에서 $f(g) = \sum_{\lambda} d(\lambda)\lambda(g)$이다. 따라서 (6)의 (i)과 (9)에 의해
$$
\begin{aligned}
&\sum_{g \in G} f(g)\,\overline{\lambda'(g)} \\
&\quad = \sum_{g \in G} \sum_{\lambda \in \widehat{G}} d(\lambda)\lambda(g)\,\overline{\lambda'(g)} \\
&\quad = \sum_{\lambda \in \widehat{G}} d(\lambda) \sum_{g \in G} \lambda(g)\,\overline{\lambda'(g)}
\end{aligned}
$$
이다. [[orthogonality-of-characters-of-abelian-groups|아벨군의 지표의 직교 관계]]의 (4)에 의해 안쪽 합은 $\lambda = \lambda'$일 때 $N$, 아닐 때 $0$이므로, (4)의 (iv)에 의해 오른쪽은 $d(\lambda')N$이다. 왼쪽은 정의에 의해 $Nc_{\lambda'}$이므로 $d(\lambda')N = Nc_{\lambda'}$이고, $N \ne 0$이므로 $d(\lambda') = c_{\lambda'}$이다. $\blacksquare$
:::

## 예시와 반례

:::example[원소가 넷인 순환군에서 한 원소 골라내기]
$G = \mathbb{Z}_4$이면 [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (3)의 (iii)에 의해 $\widehat{G} = \{\lambda_0, \lambda_1, \lambda_2, \lambda_3\}$이고 $\lambda_k([j]) = \omega_4^{jk}$이며, [[complex-orthonormal-examples|복소 정규직교 기저의 예]]의 (2)에 의해 $\omega_4 = i$입니다. $a = [1]$에서 (1)의 왼쪽은
$$
\frac{1}{4}\sum_{k=0}^{3} \overline{i^{k}}\, i^{jk} = \frac{1}{4}\sum_{k=0}^{3} i^{(j-1)k}
$$
입니다. [[complex-conjugate|켤레복소수]]의 정의에서 $\overline{i} = -i = i^{-1}$이고, [[power-of-a-complex-number|복소수의 거듭제곱]]의 (4)와 (3)에 의해 $\overline{i^k} = (i^{-1})^k = i^{-k}$이며 $i^{-k}i^{jk} = i^{(j-1)k}$이기 때문입니다. $j = 1$이면 각 항이 $1$이라 값은 $1$이고, $j = 0, 2, 3$이면 $i^{j-1}$이 차례로 $-i$, $i$, $-1$이므로 합은 $1 - i - 1 + i$, $1 + i - 1 - i$, $1 - 1 + 1 - 1$로 모두 $0$입니다.
:::

:::example[함수 하나의 전개]
$G = \mathbb{Z}_2$이면 $\widehat{G} = \{\lambda_0, \lambda_1\}$이고 $\lambda_1([j]) = (-1)^j$입니다([[roots-of-unity|1 의 거듭제곱근]]의 (2)에 의해 $\omega_2 \in \mu_2$이고 $\operatorname{ord}(\omega_2) = 2$이므로 $\omega_2 \ne 1$이며, 그 (5)의 $\mu_2 = \{1, -1\}$에서 $\omega_2 = -1$). $f([0]) = 3$, $f([1]) = 5$인 $f$의 계수는 (3)에 의해 $c_{\lambda_0} = \frac{1}{2}(3 + 5) = 4$, $c_{\lambda_1} = \frac{1}{2}(3 - 5) = -1$이고, 실제로 $4\lambda_0 - \lambda_1$은 $[0]$에서 $4 - 1 = 3$, $[1]$에서 $4 + 1 = 5$입니다.
:::

:::counterexample[골라내는 식에서 켤레를 빼면 다른 원소가 골라진다]
(1)에서 $\overline{\lambda(a)}$ 대신 $\lambda(a)$를 쓰면 $\frac{1}{|G|}\sum_{\lambda}\lambda(a)\lambda(g) = \frac{1}{|G|}\sum_{\lambda}\lambda(ag)$이고, [[orthogonality-of-characters-of-abelian-groups|아벨군의 지표의 직교 관계]]의 (2)에 의해 이것은 $ag = e$, 곧 $g = a^{-1}$일 때 $1$입니다. 위의 $\mathbb{Z}_4$에서 $a = [1]$이면 골라지는 것은 $[1]$이 아니라 $[3]$입니다. $a = a^{-1}$인 원소에서만 두 식이 같습니다.
:::

## 확인 질문

:::check[(2)에서 $X_a$가 공집합이면 오른쪽은 무엇이 되는가?]
왼쪽은 빈 합이므로 $0$이고([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (1)의 (ii)), (2)에 의해 오른쪽도 $0$입니다. 지표마다의 합 $\sum_{x} \lambda(p(x))t(x)$는 $0$이 아닐 수 있지만, $\overline{\lambda(a)}$를 곱해 지표에 대해 더하면 서로 지워집니다.
:::

:::check[(3)에서 $f = \lambda'$ 자신이면 계수는 무엇인가?]
$c_\lambda = \frac{1}{|G|}\sum_{g}\lambda'(g)\overline{\lambda(g)}$이고 [[orthogonality-of-characters-of-abelian-groups|아벨군의 지표의 직교 관계]]의 (4)에 의해 $\lambda = \lambda'$이면 $1$, 아니면 $0$입니다. 전개는 $\lambda' = 1 \cdot \lambda'$ 하나뿐이고, 유일성과 맞습니다.
:::
