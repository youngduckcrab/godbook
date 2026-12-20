---
title: 단어와 Xⁿ − 1 로 나눈 나머지의 대응
title_en: Words as Residues modulo Xⁿ − 1
aliases: [단어의 다항식, "몫환 F[X]/(Xⁿ − 1)", 순환 자리옮김은 X 를 곱하는 것, polynomial of a word, "quotient ring F[X]/(X^n - 1)"]
kind: theorem
proof: full
field: information-theory
msc: ["94B15"]
level: undergrad
summary: 단어 (x₁, …, xₙ) 에 다항식 x₁ + x₂X + ⋯ + xₙXⁿ⁻¹ 을 대응시키고, 이것을 Xⁿ − 1 로 나눈 나머지류로 보내면 Fⁿ 에서 몫환 F[X]/(Xⁿ − 1) 로의 선형 동형사상이 된다. 이 대응에서 순환 자리옮김은 X 의 잉여류를 곱하는 것이고, 해밍 무게는 영이 아닌 계수의 개수이다.
requires: [set, subset, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, image-of-finite-set, ring, field, ring-homomorphism, ideal, quotient-ring, polynomial-ring, degree-of-a-polynomial, division-algorithm-for-polynomials, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, basis-of-quotient-of-polynomial-ring, hamming-weight, cyclic-shift-and-cyclic-code]
sources:
  - ref: judson-abstract-algebra
    loc: "22.2절 Polynomial Codes, pp.282–284; 22.4절 Exercise 27, p.290"
    checked: original
    note: "출처는 이진 n-튜플 (a_0, a_1, …, a_{n−1}) 을 다항식 a_0 + a_1x + ⋯ + a_{n−1}x^{n−1} 에 대응시키고(p.282–283, 예 (10011) ↔ 1 + x³ + x⁴), 몫환 R_n = ℤ₂[x]/⟨xⁿ − 1⟩ 을 tⁿ = 1 인 다항식 a_0 + a_1t + ⋯ + a_{n−1}t^{n−1} 의 환으로 본다(p.283–284). 출처는 ℤ₂ⁿ 과 R_n 이 벡터공간으로 동형이라는 것을 'an easy exercise' 라 하고(p.284) Exercise 27 로 남기며, 그 뒤로 두 집합의 원소를 동일시한다. 또 tf(t) = a_{n−1} + a_0t + ⋯ + a_{n−2}t^{n−1} 이 순환 자리옮김한 단어라고 적는다(p.284). 이 항목은 아무 체 위에서 대응 λ_n 을 정의하고, 동일시하지 않고 동형사상으로 진술해 (1)–(4)를 증명한다. 출처의 튜플은 번호가 0 부터이고 이 사이트의 단어는 번호가 1 부터여서, 출처의 a_{k−1} 이 이 항목의 x_k 이다. 출처 p.284 의 두 곳(정리 22.16 의 진술과 그 앞 문단)은 ℤ₂[x] 대신 Z[x]/⟨xⁿ − 1⟩ 이라 적는다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
[[field|체]] $F$의 원소 $0$, $1$, 합과 곱은 [[ring|환]]의 표기이다. 다항식환 $F[X]$, 계수 $\operatorname{coef}_j$, 상수 다항식 $\kappa(c)$와 읽는 약속, 부정원 $X$, 나누어떨어짐 $g \mid h$는 [[polynomial-ring|다항식환]]의 것이고, 차수 $\deg$와 모닉은 [[degree-of-a-polynomial|다항식의 차수]]의 것이며, 나눈 나머지는 [[division-algorithm-for-polynomials|다항식의 나눗셈 정리]]의 것이다. 거듭제곱 $X^j$는 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것, 합의 기호 $\sum$은 [[finite-sums-in-a-ring|환의 유한 합]]의 것이다. 주 아이디얼 $fF[X]$는 [[ideal|아이디얼]]의 것이고, 몫환과 잉여류 $h + I$는 [[quotient-ring|몫환]]의 것이며, 몫환 $F[X]/I$의 스칼라배는 [[basis-of-quotient-of-polynomial-ring|다항식환의 몫의 기저]]의 (1)의 것이다. $F^n$과 좌표 $x_k$는 [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 것, 기저는 [[basis-over-a-field|체 위의 기저와 좌표]], 선형사상과 동형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이다. 해밍 무게 $\operatorname{wt}$는 [[hamming-weight|해밍 무게]]의 것, 순환 자리옮김 $\operatorname{cyc}$는 [[cyclic-shift-and-cyclic-code|순환 자리옮김과 순환 부호]]의 것이다.

**몫환 $\mathcal{R}_n$.** $F$가 체이고 $n$이 자연수라 하자. 몫환
$$
\mathcal{R}_n = F[X] / (X^n - 1)F[X]
$$
을 쓰고, $h \in F[X]$에 잉여류 $h + (X^n - 1)F[X]$를 대응시키는 표준 준동형([[quotient-ring|몫환]]의 (5))을 $\pi_n : F[X] \to \mathcal{R}_n$으로 쓴다. 아래 (2)에 의해 $\mathcal{R}_n$은 단위원 $\pi_n(1)$을 갖는 가환환이고, 몫환의 스칼라배 $c\,\pi_n(h) = \pi_n(ch)$로 $F$ 위의 벡터공간이다. 반복 부호 $R_n$과는 다른 글자이다.

**단어의 다항식.** $x \in F^n$에 대하여
$$
\operatorname{pol}(x) = \sum_{k=1}^{n} x_k X^{k-1}
$$
을 $x$의 **다항식**이라 한다. 곧 $\operatorname{pol}(x_1, \dots, x_n) = x_1 + x_2 X + \cdots + x_n X^{n-1}$이다. 함수 $\lambda_n : F^n \to \mathcal{R}_n$을 $\lambda_n(x) = \pi_n(\operatorname{pol}(x))$로 정한다.

다음이 성립한다. 아래에서 $F$는 체, $n$은 자연수, $x, y \in F^n$, $\alpha \in F$, $h \in F[X]$이다.

1. (단어의 다항식)
   - (i) $1 \le k \le n$에서 $\operatorname{coef}_{k-1}(\operatorname{pol}(x)) = x_k$이고, $j \ge n$에서 $\operatorname{coef}_j(\operatorname{pol}(x)) = 0$이다.
   - (ii) $\operatorname{pol}(x + y) = \operatorname{pol}(x) + \operatorname{pol}(y)$이고 $\operatorname{pol}(\alpha x) = \alpha \operatorname{pol}(x)$이다.
   - (iii) $\operatorname{pol}(x) = 0$인 것은 정확히 $x = 0$일 때이고, $x \ne 0$이면 $\deg \operatorname{pol}(x) \le n - 1$이다.
   - (iv) $h = 0$이거나 $\deg h \le n - 1$이면 $\operatorname{pol}(z) = h$인 $z \in F^n$이 정확히 하나 있고, 그것은 $z_k = \operatorname{coef}_{k-1}(h)$ ($1 \le k \le n$)인 단어이다. 따라서 $\operatorname{pol}$은 단사이고, 그 치역은 영다항식과 차수가 $n - 1$ 이하인 다항식 전체이다.
   - (v) $\operatorname{wt}(x)$는 $\operatorname{coef}_j(\operatorname{pol}(x)) \ne 0$인 $j \in \{0, 1, \dots, n - 1\}$의 개수이다.
2. (몫환과 동형사상)
   - (i) $X^n - 1$은 차수가 $n$인 모닉 다항식이고, $h \in (X^n - 1)F[X]$인 것은 정확히 $X^n - 1 \mid h$일 때이다. $\mathcal{R}_n$은 단위원 $\pi_n(1) \ne \pi_n(0)$을 갖는 가환환이다.
   - (ii) $\lambda_n : F^n \to \mathcal{R}_n$은 동형사상이다. 따라서 $\mathcal{R}_n$은 $n$차원이고 $\pi_n(1), \pi_n(X), \dots, \pi_n(X^{n-1})$은 그 기저이다.
   - (iii) $\lambda_n(x) = \pi_n(h)$인 것은 정확히 $X^n - 1 \mid h - \operatorname{pol}(x)$일 때이다.
   - (iv) $h$를 $X^n - 1$로 나눈 나머지를 $r$이라 하면, $\lambda_n(z) = \pi_n(h)$인 $z \in F^n$은 정확히 하나이고 그것은 $\operatorname{pol}(z) = r$인 단어, 곧 $z_k = \operatorname{coef}_{k-1}(r)$인 단어이다.
3. (자리옮김은 $X$를 곱하는 것)
   - (i) $X \operatorname{pol}(x) = \operatorname{pol}(\operatorname{cyc} x) + x_n (X^n - 1)$이다.
   - (ii) $\lambda_n(\operatorname{cyc} x) = \pi_n(X)\,\lambda_n(x)$이다.
   - (iii) $\pi_n(X^n) = \pi_n(1)$이다. 따라서 $\pi_n(X)$는 $\mathcal{R}_n$의 가역원이고 그 역원은 $\pi_n(X^{n-1})$이다.
4. (스칼라배는 상수를 곱하는 것) $u \in \mathcal{R}_n$이면 $\alpha u = \pi_n(\alpha)\,u$이다. 특히 $\alpha \lambda_n(x) = \pi_n(\alpha)\lambda_n(x) = \lambda_n(\alpha x)$이다.
:::

:::english
**The ring $\mathcal{R}_n$.** For a field $F$ and a natural number $n$ let $\mathcal{R}_n = F[X]/(X^n - 1)F[X]$ and let $\pi_n : F[X] \to \mathcal{R}_n$ be the canonical homomorphism. It is a commutative ring with identity $\pi_n(1)$ and a vector space over $F$ via $c\,\pi_n(h) = \pi_n(ch)$.

**Polynomial of a word.** For $x \in F^n$ put $\operatorname{pol}(x) = \sum_{k=1}^{n} x_k X^{k-1}$, and $\lambda_n(x) = \pi_n(\operatorname{pol}(x))$.

1. (Polynomial of a word) (i) $\operatorname{coef}_{k-1}(\operatorname{pol}(x)) = x_k$ for $1 \le k \le n$ and $\operatorname{coef}_j(\operatorname{pol}(x)) = 0$ for $j \ge n$. (ii) $\operatorname{pol}$ is additive and $\operatorname{pol}(\alpha x) = \alpha \operatorname{pol}(x)$. (iii) $\operatorname{pol}(x) = 0$ iff $x = 0$; otherwise $\deg \operatorname{pol}(x) \le n - 1$. (iv) Every $h$ that is $0$ or of degree at most $n - 1$ equals $\operatorname{pol}(z)$ for exactly one $z$, namely $z_k = \operatorname{coef}_{k-1}(h)$. (v) $\operatorname{wt}(x)$ is the number of $j \in \{0, \dots, n-1\}$ with $\operatorname{coef}_j(\operatorname{pol}(x)) \ne 0$.
2. (The quotient ring and the isomorphism) (i) $X^n - 1$ is monic of degree $n$; $h \in (X^n - 1)F[X]$ iff $X^n - 1 \mid h$; $\mathcal{R}_n$ is a commutative ring with identity $\pi_n(1) \ne \pi_n(0)$. (ii) $\lambda_n$ is an isomorphism of vector spaces; hence $\pi_n(1), \dots, \pi_n(X^{n-1})$ is a basis of $\mathcal{R}_n$. (iii) $\lambda_n(x) = \pi_n(h)$ iff $X^n - 1 \mid h - \operatorname{pol}(x)$. (iv) If $r$ is the remainder of $h$ divided by $X^n - 1$, the unique $z$ with $\lambda_n(z) = \pi_n(h)$ is the word with $\operatorname{pol}(z) = r$.
3. (The shift is multiplication by $X$) (i) $X \operatorname{pol}(x) = \operatorname{pol}(\operatorname{cyc} x) + x_n(X^n - 1)$. (ii) $\lambda_n(\operatorname{cyc} x) = \pi_n(X)\lambda_n(x)$. (iii) $\pi_n(X^n) = \pi_n(1)$; hence $\pi_n(X)$ is a unit of $\mathcal{R}_n$ with inverse $\pi_n(X^{n-1})$.
4. (Scalars are constants) $\alpha u = \pi_n(\alpha) u$ for $u \in \mathcal{R}_n$; in particular $\alpha\lambda_n(x) = \lambda_n(\alpha x)$.
:::

## 직관

단어 $x_1 x_2 \cdots x_n$의 좌표를 차례로 $1, X, X^2, \dots, X^{n-1}$의 계수로 적으면 차수가 $n - 1$ 이하인 다항식이 됩니다. 덧셈과 스칼라배는 좌표마다 하든 계수마다 하든 같으므로, 단어의 공간 $F^n$과 "차수가 $n - 1$ 이하인 다항식"은 벡터공간으로서 같은 모양입니다.

이 다항식에 $X$를 곱하면 계수가 한 칸씩 위로 올라가고, 맨 위의 계수 $x_n$은 $X^n$의 계수가 되어, $x_n \ne 0$이면 차수가 $n - 1$을 넘습니다. 그런데 $X^n - 1$로 나눈 나머지만 보면 $X^n$은 $1$과 같으므로, 넘친 $x_n X^n$은 상수항 $x_n$으로 돌아옵니다. 이것이 정확히 순환 자리옮김입니다((3)). 그래서 단어를 다항식 그 자체가 아니라 "$X^n - 1$로 나눈 나머지류", 곧 몫환 $\mathcal{R}_n$의 원소로 보면 자리옮김이 환의 곱셈이 됩니다.

$\lambda_n$은 $F^n$과 $\mathcal{R}_n$을 잇는 동형사상이지만, 이 사이트는 두 집합을 같은 것으로 보지 않습니다. 단어는 함수 $\{1, \dots, n\} \to F$이고 $\mathcal{R}_n$의 원소는 다항식의 잉여류여서 서로 다른 대상이기 때문입니다. 순환 부호를 아이디얼로 보는 다음 항목도 늘 $\lambda_n$을 거쳐 옮깁니다.

## 증명

:::idea
(1)은 다항식의 계수로 쓴 꼴과 그 유일성이다. (2)는 다항식환의 몫의 기저 $1, X, \dots, X^{n-1}$의 잉여류에 관한 좌표 동형사상이 $\lambda_n$이라는 것이다. (3)은 $X\operatorname{pol}(x)$를 첨자를 옮겨 계산한다.
:::

:::hint[1]
$\lambda_n(x) = \sum_{k=1}^{n} x_k\,\pi_n(X^{k-1})$이다.
:::

:::hint[2]
$X \operatorname{pol}(x) = \sum_{k=2}^{n} x_{k-1} X^{k-1} + x_n X^n$이다.
:::

:::proof
**(1)의 (i).** [[finite-sums-in-a-ring|환의 유한 합]]의 (5)($t = -1$)에 의해 $\operatorname{pol}(x) = \sum_{j=0}^{n-1} x_{j+1} X^j$이고, [[polynomial-ring|다항식환]]의 (5)의 (i)을 $N = n - 1$, $a_j = x_{j+1}$에 쓰면 된다.

**(1)의 (ii).** 환의 유한 합의 (6)의 (i)과 환 $F[X]$의 분배법칙에 의해 $\operatorname{pol}(x) + \operatorname{pol}(y) = \sum_{k=1}^{n} (x_k + y_k) X^{k-1} = \operatorname{pol}(x + y)$이다. 환의 유한 합의 (9)에 의해 $\alpha \operatorname{pol}(x) = \sum_{k=1}^{n} (\alpha x_k) X^{k-1} = \operatorname{pol}(\alpha x)$이다(상수 다항식은 다항식환의 (3)의 (iv)대로 읽는다).

**(1)의 (iii).** (i)에 의해 $\operatorname{pol}(x)$의 모든 계수가 $0$인 것은 정확히 모든 $x_k$가 $0$일 때이다. $x \ne 0$이면 $\operatorname{pol}(x) \ne 0$이고, $j \ge n$에서 계수가 $0$이므로 [[degree-of-a-polynomial|다항식의 차수]]의 (1)에 의해 $\deg \operatorname{pol}(x) \le n - 1$이다.

**(1)의 (iv).** 다항식의 차수의 (1)에 의해 $h = \sum_{j=0}^{n-1} \operatorname{coef}_j(h) X^j$이고, $z_k = \operatorname{coef}_{k-1}(h)$로 두면 (i)의 계산과 같이 이것은 $\operatorname{pol}(z)$이다. $\operatorname{pol}(z') = h$이면 (i)에 의해 $z'_k = \operatorname{coef}_{k-1}(h) = z_k$이므로 $z' = z$이다. (iii)에 의해 $\operatorname{pol}$의 값은 모두 영다항식이거나 차수가 $n - 1$ 이하이므로 치역에 대한 주장이 나온다.

**(1)의 (v).** $S = \{k \in \{1, \dots, n\} : x_k \ne 0\}$이고, $k$에 $k - 1$을 대응시키는 단사 함수는 (i)에 의해 $S$를 $\{j \in \{0, \dots, n-1\} : \operatorname{coef}_j(\operatorname{pol}(x)) \ne 0\}$ 위로 옮긴다. [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 두 집합의 원소의 개수는 같다.

**(2)의 (i).** 다항식의 차수의 (2)에 의해 $X^n$은 차수가 $n \ge 1$인 모닉 다항식이고 $-1$은 영이거나 차수가 $0$이므로, (3)에 의해 $X^n - 1 \ne 0$은 차수가 $n$이고 최고차계수가 $1$이다. [[basis-of-quotient-of-polynomial-ring|다항식환의 몫의 기저]]의 설정에서 $h \in (X^n - 1)F[X]$인 것은 정확히 $X^n - 1 \mid h$일 때이다. 다항식의 차수의 (7)에 의해 $F[X]$의 가역원은 영이 아닌 상수 다항식뿐이고 $\deg(X^n - 1) = n \ge 1$이므로, $1 = (X^n - 1)g$인 $g$는 없고 $1 \notin (X^n - 1)F[X]$이다. [[ideal|아이디얼]]의 (4)에 의해 $(X^n - 1)F[X]$는 진아이디얼이고, [[quotient-ring|몫환]]의 (4)의 (i), (ii)에 의해 $\mathcal{R}_n$은 단위원 $\pi_n(1)$을 갖는 가환환이다. 몫환의 (3)에 의해 $\pi_n(1) = \pi_n(0)$은 $1 \in (X^n - 1)F[X]$를 뜻하므로 $\pi_n(1) \ne \pi_n(0)$이다.

**(2)의 (ii).** 다항식환의 몫의 기저의 (3)을 $f = X^n - 1$에 쓰면 $\pi_n(1), \pi_n(X), \dots, \pi_n(X^{n-1})$은 $\mathcal{R}_n$의 기저이다. [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (7)에 의해 $C(x) = \sum_{k=1}^{n} x_k\,\pi_n(X^{k-1})$인 함수 $C : F^n \to \mathcal{R}_n$은 동형사상이다. 스칼라배의 정의에 의해 $x_k\,\pi_n(X^{k-1}) = \pi_n(x_k X^{k-1})$이고, $\pi_n$은 덧셈군의 [[ring-homomorphism|준동형]]이므로 환의 유한 합의 (7)에 의해 $C(x) = \pi_n\bigl(\sum_{k=1}^{n} x_k X^{k-1}\bigr) = \lambda_n(x)$이다. 따라서 $\lambda_n = C$는 동형사상이고, 그 기저의 길이가 $n$이므로 $\dim_F \mathcal{R}_n = n$이다.

**(2)의 (iii).** 몫환의 (3)에 의해 $\pi_n(\operatorname{pol}(x)) = \pi_n(h)$인 것은 정확히 $h - \operatorname{pol}(x) \in (X^n - 1)F[X]$일 때이고, (i)에 의해 이것은 $X^n - 1 \mid h - \operatorname{pol}(x)$와 같다.

**(2)의 (iv).** 다항식환의 몫의 기저의 (2)에 의해 $\pi_n(h) = \pi_n(r)$이다. $r$은 영이거나 차수가 $n - 1$ 이하이므로 (1)의 (iv)에 의해 $\operatorname{pol}(z) = r$인 $z$가 있고 $\lambda_n(z) = \pi_n(r) = \pi_n(h)$이다. (ii)에 의해 $\lambda_n$은 단사이므로 이런 $z$는 하나뿐이다.

**(3)의 (i).** 환의 유한 합의 (9)와 (5)($t = 1$), (2)(끝항 떼기)에 의해
$$
\begin{aligned}
X \operatorname{pol}(x) &= \sum_{k=1}^{n} x_k X^{k} \\
&= \sum_{k=2}^{n+1} x_{k-1} X^{k-1} \\
&= \sum_{k=2}^{n} x_{k-1} X^{k-1} \\
&\qquad + x_n X^n
\end{aligned}
$$
이다. 여기서 $X \cdot X^{k-1} = X^k$는 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (i)이다. 한편 $\operatorname{cyc}$의 정의와 환의 유한 합의 (2)(첫 항 떼기)에 의해 $\operatorname{pol}(\operatorname{cyc} x) = x_n + \sum_{k=2}^{n} x_{k-1} X^{k-1}$이다. 두 식의 차는 $x_n X^n - x_n = x_n(X^n - 1)$이다. $n = 1$이면 $\sum_{k=2}^{1}$은 빈 합 $0$이고 같은 계산이 그대로 성립한다.

**(3)의 (ii), (iii).** (i)에 $\pi_n$을 쓰면, $\pi_n$이 환 준동형이고 $\pi_n(X^n - 1) = \pi_n(0)$(몫환의 (3))이므로 $\pi_n(X)\lambda_n(x) = \pi_n(X\operatorname{pol}(x)) = \lambda_n(\operatorname{cyc} x)$이다. 마찬가지로 $\pi_n(X^n) - \pi_n(1) = \pi_n(X^n - 1) = \pi_n(0)$이다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (i)에 의해 $X \cdot X^{n-1} = X^n$이므로 $\pi_n(X)\pi_n(X^{n-1}) = \pi_n(X^n) = \pi_n(1)$이고, $\mathcal{R}_n$은 가환환이므로 $\pi_n(X^{n-1})$은 $\pi_n(X)$의 역원이다.

**(4).** $u = \pi_n(g)$로 쓰면 스칼라배의 정의에 의해 $\alpha u = \pi_n(\alpha g) = \pi_n(\alpha)\pi_n(g) = \pi_n(\alpha) u$이다. 마지막 등식은 (1)의 (ii)에서 $\pi_n(\alpha)\pi_n(\operatorname{pol}(x)) = \pi_n(\operatorname{pol}(\alpha x))$이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$의 원소 $[0], [1], \dots$을 $0, 1, \dots$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[원소가 셋인 체 위의 길이 4인 단어를 자리옮김하기]
$F = \mathbb{Z}_3$, $n = 4$에서 $x = 2011$이면 $\operatorname{pol}(x) = 2 + X^2 + X^3$입니다. $X$를 곱하면 $2X + X^3 + X^4$이고, $X^4 = (X^4 - 1) + 1$이므로 $X^4 - 1$로 나눈 나머지는 $1 + 2X + X^3$입니다. (2)의 (iv)에 의해 $\pi_4(X)\lambda_4(x)$에 대응하는 단어는 $1201$이고, 실제로 $\operatorname{cyc}(2011) = 1201$입니다. (3)의 (i)의 등식은
$$
\begin{aligned}
&X(2 + X^2 + X^3) \\
&\quad = (1 + 2X + X^3) \\
&\qquad + 1 \cdot (X^4 - 1)
\end{aligned}
$$
입니다.
:::

:::example[차수가 큰 다항식에 대응하는 단어]
$F = \mathbb{Z}_2$, $n = 3$에서 $h = X^5 + X + 1$을 $X^3 - 1$로 나누면 $X^5 = X^2(X^3 - 1) + X^2$이므로 나머지는 $X^2 + X + 1$입니다. (2)의 (iv)에 의해 $\lambda_3(z) = \pi_3(h)$인 단어는 $z = 111$이고, $\operatorname{wt}(z) = 3$은 나머지의 영이 아닌 계수의 개수입니다. $h$ 자체의 영이 아닌 계수도 셋이지만, 일반적으로 무게는 나머지로 세야 합니다. 예컨대 $X^3 + 1$은 영이 아닌 계수가 둘인데 나머지가 $0$이어서 $\pi_3(X^3 + 1)$에 대응하는 단어는 $000$입니다.
:::

:::counterexample[X² + 1 로 나누면 자리옮김이 되지 않는 경우]
$F = \mathbb{Z}_3$, $n = 2$에서 $X^2 - 1$ 대신 $X^2 + 1$로 나눈 나머지류에 $X$를 곱해 봅시다. $a + bX$에 $X$를 곱하면 $aX + bX^2 = -b + aX + b(X^2 + 1)$이므로 나머지는 $-b + aX$, 곧 단어 $(a, b)$가 $(-b, a)$로 갑니다. $\operatorname{cyc}(a, b) = (b, a)$와는 $b \ne 0$일 때 다릅니다. 자리옮김이 $X$를 곱하는 것이 되는 까닭은 나누는 다항식이 $X^n - 1$이어서 $X^n$이 $1$로 돌아오기 때문입니다.
:::

## 확인 질문

:::check[$F = \mathbb{Z}_2$, $n = 5$에서 $\pi_5(X^{12})$에 대응하는 단어는 무엇인가?]
$X^{12} = X^{10}X^2$이고 (3)의 (iii)에 의해 $\pi_5(X^{10}) = \pi_5(X^5)^2 = \pi_5(1)$이므로 $\pi_5(X^{12}) = \pi_5(X^2)$입니다. $\operatorname{pol}(z) = X^2$인 단어는 $z = 00100$입니다.
:::

:::check[$\mathcal{R}_n$의 원소의 개수는 몇 개인가?]
$F$가 원소가 $q$개인 유한체이면 (2)의 (ii)에 의해 $\lambda_n$이 전단사이므로 $\mathcal{R}_n$의 원소는 $F^n$과 같이 $q^n$개입니다.
:::
