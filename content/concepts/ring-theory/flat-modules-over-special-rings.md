---
title: 국소환과 주 아이디얼 정역 위의 평탄 가군
title_en: Flat Modules over Local Rings and Principal Ideal Domains
aliases: [국소환 위의 평탄 가군, 주 아이디얼 정역 위의 평탄 가군, 유한생성 평탄 가군은 자유, 평탄과 꼬임 없음, flat module over a local ring, flat module over a principal ideal domain, flat and torsion-free]
kind: theorem
field: ring-theory
msc: ["13C11", "13C12"]
level: undergrad
summary: "국소환 위의 유한생성 평탄 가군은 자유 가군이고 최소 생성계가 모두 기저이다. 정역 위의 평탄 가군은 꼬임이 없고, 주 아이디얼 정역에서는 거꾸로도 성립한다. 정역의 분수체는 평탄하지만 분수체를 정역으로 나눈 몫은 정역이 체일 때만 평탄하다."
requires: [mathematical-induction, integers-modulo-n, field, vector-space-over-a-field, span-and-independence-over-a-field, integral-domain, ideal, principal-ideal-domain, field-of-fractions, rational-numbers-field, polynomial-ring-in-several-variables, properties-of-polynomial-rings-in-several-variables, module, submodule, module-homomorphism, modules-vector-spaces-and-abelian-groups, quotient-module, restriction-of-scalars, generated-submodule, monic-relation-of-an-endomorphism, independence-and-basis-of-modules, free-module, local-ring, minimal-generators-over-a-local-ring, ring-of-fractions, torsion-submodule, cyclic-module-and-annihilator, finitely-generated-projective-module, projective-modules-over-special-rings, flat-module, ideal-criterion-for-flatness, equational-criterion-for-flatness]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Finite projective modules 절, Lemma 00NZ, algebra.tex:19234–19278"
    checked: original
    note: "진술은 (2)의 유한생성 평탄 가군이 자유 가군이라는 것이고, 증명 안에서 (1)을 방정식 판정과 길이에 관한 귀납으로 보인다. 여기서도 같은 길을 가되, 귀납을 길이 1 이 아니라 길이 0 에서 시작한다."
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "8장 1절의 보기 3)–5), p.447; 8장 2절, Fact 2.6, p.457, Proposition 2.8, p.457–458; Exercise 1, p.474, 풀이 p.477; 12장 3절, Theorem 3.2 의 2a 와 2b, p.692"
    checked: original
    note: "p.447 은 평탄 가군의 꼬임 부분가군이 0 이라는 것을 설명하고, 유한생성 아이디얼이 모두 주 아이디얼인 정역에서 평탄한 것과 꼬임 없는 것이 같다는 것을 Exercise 1 과 12장의 정리로 돌리며, 두 부정원이 생성한 아이디얼을 꼬임 없지만 평탄하지 않은 예로 든다. Fact 2.6 은 (2)에 해당하고, 생성하는 열에서 기저를 뽑을 수 있다는 말도 있다. Exercise 1 의 풀이는 꼬임 없는 가군의 관계를 최대공약수로 나누어 자명하게 만들며, 주 아이디얼 정역이면 (4)의 첫 문장이다. 12장의 2a 는 평탄 가군의 부분가군이 모두 평탄한 환을 다룬다."
  - ref: stacks-project-more-algebra
    loc: "Lemma 0538, more-algebra.tex:4902–4911; Lemma 0AUW, more-algebra.tex:4942–4982"
    checked: original
    note: "0538 은 정역 위의 평탄 가군이 꼬임 없다는 (3)이다. 0AUW 는 데데킨트 정역에서 평탄한 것과 꼬임 없는 것이 같고, 주 아이디얼 정역에서 유한생성이고 꼬임 없는 가군은 자유라는 것으로, 주 아이디얼 정역의 경우가 (4)이다. 출처는 국소화해서 값매김환의 경우로 줄이고 거기서 방정식 판정을 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이라 하자. 평탄하다는 말은 [[flat-module|평탄 가군]]의 것이고, 사영 가군은 [[finitely-generated-projective-module|유한생성 사영 가군]]의 것이며 늘 유한생성이다. 생성과 유한생성은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것, 일차독립과 기저는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것, 자유 가군(길이가 유한한 기저가 있는 가군)은 [[free-module|자유 가군과 기저의 보편 성질]]의 것이다. 꼬임 원소와 꼬임 없는 가군은 [[torsion-submodule|꼬임 부분가군]]의 것이고, 아이디얼과 가군의 곱 $\mathfrak{m}M$은 [[monic-relation-of-an-endomorphism|자기준동형의 모닉 관계식]]의 것이다.

$(R, \mathfrak{m})$이 [[local-ring|국소환]]이고 $k = R/\mathfrak{m}$이 그 잉여체이며 $M$이 $R$-가군이면, [[quotient-module|몫가군]] $M/\mathfrak{m}M$은 $(r + \mathfrak{m})(x + \mathfrak{m}M) = rx + \mathfrak{m}M$으로 $k$ 위의 벡터공간이다([[restriction-of-scalars|스칼라의 제한]]의 (4)의 (ii)). $M$이 유한생성이 아니어도 그렇다.

1. (국소환, 일차독립의 올림) $(R, \mathfrak{m})$이 국소환이고 $M$이 평탄한 $R$-가군이라 하자($M$은 유한생성이 아니어도 된다). $n \ge 0$이고 $x_1, \dots, x_n \in M$이며 $x_1 + \mathfrak{m}M, \dots, x_n + \mathfrak{m}M$이 $M/\mathfrak{m}M$에서 $k$ 위에서 [[span-and-independence-over-a-field|일차독립]]이면, $x_1, \dots, x_n$은 $R$ 위에서 일차독립이다.
2. (국소환, 유한생성) $(R, \mathfrak{m})$이 국소환이고 $M$이 유한생성 $R$-가군이라 하자. $M$이 평탄한 것, 사영 가군인 것, 자유 가군인 것은 서로 같다. $M$이 평탄하면 [[minimal-generators-over-a-local-ring|최소 생성계]]는 모두 $M$의 기저이고, 따라서 $M$을 생성하는 모든 열은 $M$의 기저인 부분열을 갖는다.
3. (정역) $R$가 [[integral-domain|정역]]이면 평탄한 $R$-가군은 꼬임 없는 가군이다.
4. (주 아이디얼 정역) $R$가 [[principal-ideal-domain|주 아이디얼 정역]]이라 하자. $R$-가군 $M$이 평탄한 것은 정확히 $M$이 꼬임 없는 가군일 때이다. 따라서 평탄한 $R$-가군의 부분가군은 평탄하다. $M$이 유한생성이면 평탄한 것, 꼬임 없는 것, 자유 가군인 것, 사영 가군인 것은 서로 같다.
5. (분수체와 그 몫) $D$가 정역이고 $K = \operatorname{Frac} D$와 $\iota_D : D \to K$가 [[field-of-fractions|분수체]]의 것이라 하자. $K$는 $d \in D$와 $z \in K$의 스칼라배가 $\iota_D(d)z$인 $D$-가군으로 본다.
   - (i) $K$는 평탄한 $D$-가군이다.
   - (ii) $D$-가군 $K/\iota_D(D)$가 평탄한 것은 정확히 $D$가 [[field|체]]일 때이다. $D$가 체이면 $K/\iota_D(D)$는 영가군이다.
   - (iii) $\mathbb{Z}$-가군으로 $\mathbb{Q}$는 평탄하고 $\mathbb{Q}/\mathbb{Z}$는 평탄하지 않다. $\mathbb{Q}$는 [[rational-numbers-field|유리수체]]의 것이다.
6. (꼬임 없지만 평탄하지 않은 가군) $F$가 체이고 $R = F[X, Y]$가 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이면, $X$와 $Y$가 생성한 아이디얼 $I = \{Xp + Yq : p, q \in R\}$은 유한생성이고 꼬임 없는 $R$-가군이지만 평탄하지 않다. 따라서 (4)에서 주 아이디얼 정역을 정역으로 바꾸면 거짓이다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of modules. Flatness is that of flat modules, and projective modules are those of finitely generated projective modules and are always finitely generated. Generation and finite generation are those of generated submodules and finitely generated modules, linear independence and bases are those of linear independence and bases of modules, and free modules (modules with a basis of finite length) are those of free modules and the universal property of a basis. Torsion elements and torsion-free modules are those of the torsion submodule, and the product $\mathfrak{m}M$ of an ideal and a module is that of the monic relation of an endomorphism.

If $(R, \mathfrak{m})$ is a local ring, $k = R/\mathfrak{m}$ its residue field and $M$ an $R$-module, then the quotient module $M/\mathfrak{m}M$ is a vector space over $k$ by $(r + \mathfrak{m})(x + \mathfrak{m}M) = rx + \mathfrak{m}M$ ((4)(ii) of restriction of scalars). This holds even if $M$ is not finitely generated.

1. (Local rings, lifting linear independence) Let $(R, \mathfrak{m})$ be a local ring and $M$ a flat $R$-module ($M$ need not be finitely generated). If $n \ge 0$, $x_1, \dots, x_n \in M$, and $x_1 + \mathfrak{m}M, \dots, x_n + \mathfrak{m}M$ are linearly independent over $k$ in $M/\mathfrak{m}M$, then $x_1, \dots, x_n$ are linearly independent over $R$.
2. (Local rings, finitely generated) Let $(R, \mathfrak{m})$ be a local ring and $M$ a finitely generated $R$-module. Then $M$ is flat, $M$ is projective, and $M$ is free are equivalent. If $M$ is flat, every minimal system of generators is a basis of $M$, and hence every list generating $M$ has a sublist that is a basis of $M$.
3. (Integral domains) If $R$ is an integral domain, flat $R$-modules are torsion-free.
4. (Principal ideal domains) Let $R$ be a principal ideal domain. An $R$-module $M$ is flat if and only if it is torsion-free. Hence submodules of flat $R$-modules are flat. If $M$ is finitely generated, being flat, torsion-free, free and projective are equivalent.
5. (The field of fractions and its quotient) Let $D$ be an integral domain, and let $K = \operatorname{Frac} D$ and $\iota_D : D \to K$ be those of the field of fractions. Regard $K$ as the $D$-module in which the scalar multiple of $z \in K$ by $d \in D$ is $\iota_D(d)z$.
   - (i) $K$ is a flat $D$-module.
   - (ii) The $D$-module $K/\iota_D(D)$ is flat if and only if $D$ is a field. If $D$ is a field, $K/\iota_D(D)$ is the zero module.
   - (iii) As $\mathbb{Z}$-modules, $\mathbb{Q}$ is flat and $\mathbb{Q}/\mathbb{Z}$ is not flat. Here $\mathbb{Q}$ is that of the field of rational numbers.
6. (A torsion-free module that is not flat) Let $F$ be a field and $R = F[X, Y]$ the polynomial ring in several variables. The ideal $I = \{Xp + Yq : p, q \in R\}$ generated by $X$ and $Y$ is a finitely generated torsion-free $R$-module but is not flat. Hence (4) becomes false if principal ideal domains are replaced by integral domains.
:::

## 직관

평탄 가군에서는 원소 사이의 관계식이 모두 환 안의 등식에서 옵니다. 국소환에서는 이 말이 아주 강합니다. $\sum_i f_i x_i = 0$이 $x_i = \sum_j a_{ij}y_j$와 $\sum_i f_i a_{ij} = 0$으로 설명된다고 합시다. $x_n$이 $\mathfrak{m}M$에 들지 않으면 $x_n$을 쓰는 계수 $a_{nj}$ 가운데 적어도 하나는 $\mathfrak{m}$에 들지 않고, 국소환에서 그런 원소는 가역원입니다. 그러면 $\sum_i f_i a_{ij} = 0$에서 $f_n$을 나머지 $f_i$로 풀 수 있고, 관계식의 길이가 하나 줄어듭니다.

정역에서는 관계식이 하나짜리인 경우만 보아도 꼬임이 없다는 것이 나옵니다. $dx = 0$이고 $d \ne 0$이면 $x$를 쓰는 계수마다 $d$를 곱해 $0$이 되어야 하므로 계수가 모두 $0$입니다. 주 아이디얼 정역에서는 평탄한지를 하나짜리 관계식만으로 정할 수 있어서 거꾸로도 성립합니다. 아이디얼을 만드는 데 원소가 둘 필요한 정역에서는 하나짜리 관계식만으로는 부족할 수 있고, (6)이 그 예입니다.

## 증명

:::idea
(1)은 길이에 관한 귀납이다. 방정식 판정으로 마지막 계수를 나머지로 풀고, 원소를 바꾸어 길이가 하나 짧은 관계식을 만든다. (4)는 아이디얼 판정에서 주 아이디얼만 보면 된다는 것에서 나온다.
:::

:::hint
$x_n \notin \mathfrak{m}M$이고 $x_n = \sum_j a_{nj}y_j$이면 $a_{nj}$가 모두 $\mathfrak{m}$에 속할 수 있는가?
:::

:::hint
$f_n = \sum_{i<n} c_i f_i$를 $\sum_{i} f_i x_i = 0$에 넣고 $f_i$로 묶어 보라.
:::

:::hint
(5)의 (ii)에서 $d \in D$가 $0$도 가역원도 아니면 $\iota_D(d)^{-1}$의 류는 어떤 원소인가?
:::

:::proof
**(1)** $n$에 관한 [[mathematical-induction|수학적 귀납법]]으로 다음을 보인다. $x_1, \dots, x_n \in M$의 $M/\mathfrak{m}M$에서의 류가 $k$ 위에서 일차독립이고 $f_1, \dots, f_n \in R$가 $\sum_{i=1}^{n} f_i x_i = 0_M$을 만족하면 모든 $f_i$는 $0$이다. $n = 0$이면 보일 것이 없다.

$n \ge 1$이고 길이가 $n - 1$인 모든 열에서 성립한다고 하자. $\sum_{i=1}^{n} f_i x_i = 0_M$이면 [[equational-criterion-for-flatness|평탄성의 방정식 판정]]의 (2)에 의해 정수 $l \ge 0$과 $y_1, \dots, y_l \in M$, $a_{ij} \in R$가 있어
$$
\begin{aligned}
x_i &= \sum_{j=1}^{l} a_{ij} y_j \quad (1 \le i \le n), \\
0 &= \sum_{i=1}^{n} f_i a_{ij} \quad (1 \le j \le l)
\end{aligned}
$$
이다. 일차독립인 열의 항은 $0$이 아니므로 $x_n \notin \mathfrak{m}M$이다. $a_{n1}, \dots, a_{nl}$이 모두 $\mathfrak{m}$에 속하면($l = 0$인 경우도 여기에 든다) $x_n \in \mathfrak{m}M$이므로, $a_{nj} \notin \mathfrak{m}$인 $j$가 있다. $(R, \mathfrak{m})$이 국소환이므로 $a_{nj}$는 가역원이다. $1 \le i \le n - 1$에서 $c_i = -a_{nj}^{-1}a_{ij}$로 두면 둘째 줄의 $j$번째 등식에서
$$
f_n = \sum_{i=1}^{n-1} c_i f_i
$$
이다. 이것을 처음의 관계에 넣으면
$$
\sum_{i=1}^{n-1} f_i\,(x_i + c_i x_n) = 0_M
$$
이다. $1 \le i \le n - 1$에서 $x_i' = x_i + c_i x_n$의 류는 일차독립이다. $r_1, \dots, r_{n-1} \in R$에 대하여 $\sum_{i=1}^{n-1} r_i x_i' \in \mathfrak{m}M$이면
$$
\sum_{i=1}^{n-1} r_i x_i + \Bigl(\sum_{i=1}^{n-1} r_i c_i\Bigr) x_n \in \mathfrak{m}M
$$
이고 $x_1, \dots, x_n$의 류가 일차독립이므로 $r_1, \dots, r_{n-1} \in \mathfrak{m}$이기 때문이다. 귀납 가정에 의해 $f_1 = \cdots = f_{n-1} = 0$이고, 따라서 $f_n = 0$이다.

**(2)** 평탄한 $M$의 최소 생성계를 $x_1, \dots, x_d$라 하자. 국소환 위의 최소 생성계의 (3)의 (iii)에 의해 그 류는 $M/\mathfrak{m}M$의 $k$ 위의 기저이다. (1)에 의해 $x_1, \dots, x_d$는 $R$ 위에서 일차독립이고, $M$을 생성하므로 $M$의 기저이다. 같은 항목의 (3)의 (i)에 의해 최소 생성계가 있으므로 $M$은 자유 가군이다. 또 (3)의 (ii)에 의해 $M$을 생성하는 모든 열은 최소 생성계인 부분열을 갖고, 그 부분열은 기저이다.

자유 가군은 유한생성 사영 가군의 (3)에 의해 사영 가군이고, 사영 가군은 평탄 가군의 (3)에 의해 평탄하다.

**(3)** $M$이 평탄하고 $dx = 0_M$, $d \in R$, $d \ne 0$이면 평탄 가군의 (8)의 (iii)에 의해 $x = 0_M$이다.

**(4)** 주 아이디얼 정역의 아이디얼은 모두 주 아이디얼이다. [[ideal-criterion-for-flatness|평탄성의 아이디얼 판정]]의 (4)에 의해 $M$이 평탄한 것은 정확히 모든 $a \in R$에서
$$
\{x \in M : ax = 0_M\} = \operatorname{Ann}_R(a)M
$$
일 때이다($\operatorname{Ann}_R$는 [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 것이다). $a = 0$이면 $\operatorname{Ann}_R(a) = R$이므로 양쪽이 $M$이다. $a \ne 0$이면 $R$가 정역이므로 $\operatorname{Ann}_R(a) = \{0\}$이고 오른쪽은 $\{0_M\}$이다. 따라서 $M$이 평탄한 것은 정확히 $0$이 아닌 모든 $a \in R$에서 $ax = 0_M$인 $x$가 $0_M$뿐일 때, 곧 $M$이 꼬임 없는 가군일 때이다.

꼬임 부분가군의 (4)에 의해 꼬임 없는 가군의 부분가군은 꼬임 없는 가군이므로 둘째 문장이 나온다. $M$이 유한생성이면 [[projective-modules-over-special-rings|국소환과 주 아이디얼 정역 위의 사영 가군]]의 (2)의 (ii)에 의해 꼬임 없는 것, 자유 가군인 것, 사영 가군인 것이 서로 같다.

**(5)** (i) $U = D - \{0\}$은 $0$을 원소로 갖지 않는 곱셈에 닫힌 집합이고, 평탄 가군의 (7)의 (i)에 의해 $U^{-1}D$는 $D$ 위에서 평탄하다. [[ring-of-fractions|곱셈에 닫힌 집합과 분수환]]의 (6)에 의해 $\frac{a}{s}$를 $[(a, s)]$로 보내는 함수 $U^{-1}D \to K$는 환 동형사상이다. 이 함수는 $\frac{d}{1}$을 $\iota_D(d)$로 보내므로 $D$-가군의 동형사상이다. 평탄 가군의 (2)에 의해 $K$는 평탄하다.

(ii) $D$가 체이면 분수체의 (8)에 의해 $\iota_D$는 전사이므로 $K/\iota_D(D)$는 영가군이고 평탄하다. $D$가 체가 아니면 $0$도 가역원도 아닌 $d \in D$가 있다. $z = \iota_D(d)^{-1}$이라 하자. $z = \iota_D(b)$인 $b \in D$가 있으면 $\iota_D(db) = 1 = \iota_D(1)$이고 $\iota_D$는 단사이므로 $db = 1$이 되어 $d$가 가역원이 아니라는 것에 모순이다. 따라서 $z + \iota_D(D) \ne 0$이다. 그런데 $d\,(z + \iota_D(D)) = \iota_D(d)z + \iota_D(D) = 1 + \iota_D(D) = 0$이므로 $K/\iota_D(D)$에는 $0$이 아닌 꼬임 원소가 있다. (3)에 의해 $K/\iota_D(D)$는 평탄하지 않다.

(iii) $\mathbb{Q}$에서 정수 $a \ne 0$과 $x$가 $ax = 0$을 만족하면 $x = 0$이므로 $\mathbb{Q}$는 꼬임 없는 $\mathbb{Z}$-가군이고, $\mathbb{Z}$는 주 아이디얼 정역이므로 (4)에 의해 평탄하다. $\mathbb{Q}/\mathbb{Z}$에서 $\frac{1}{2} + \mathbb{Z}$는 $0$이 아니고 $2$를 곱하면 $0$이므로, (3)에 의해 $\mathbb{Q}/\mathbb{Z}$는 평탄하지 않다.

**(6)** $I$는 $X$와 $Y$로 생성된다. $R$는 [[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (1)에 의해 정역이고, 꼬임 부분가군의 (6)의 (ii)와 (4)에 의해 $R$의 부분가군 $I$는 꼬임 없는 가군이다. $I$가 평탄하지 않다는 것은 평탄 가군의 (9)이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_4$ 위에서 류만 보고 기저 알아내기]
[[integers-modulo-n|법 n의 정수]]의 환 $R = \mathbb{Z}_4$는 국소환이고 $\mathfrak{m} = \{[0], [2]\}$, $k$는 원소가 $2$개인 체입니다. $M = R^2$는 평탄합니다. $x_1 = ([1], [2])$, $x_2 = ([3], [1])$의 류는 $k^2$에서 $(1, 0)$, $(1, 1)$이고 일차독립입니다. (1)에 의해 $x_1$, $x_2$는 $\mathbb{Z}_4$ 위에서 일차독립입니다. 두 원소는 기저이기도 합니다. 류가 $k^2$를 생성하므로 $x_1$, $x_2$가 $M$을 생성하기 때문입니다.
:::

:::counterexample[평탄하지 않으면 일차독립이 올라오지 않는다]
$R = \mathbb{Z}_4$이고 $M = R/[2]R$이라 합시다. $\mathfrak{m}M = \{0\}$이므로 $M/\mathfrak{m}M$은 $M$과 같고, $1$의 류 $x$는 $k$ 위에서 일차독립입니다. 그러나 $[2]x = 0$이고 $[2] \ne [0]$이므로 $x$는 $R$ 위에서 일차독립이 아닙니다. (1)에서 $M$이 평탄하다는 가정이 빠지면 결론이 거짓이 될 수 있습니다.
:::

:::counterexample[유한생성이 아니면 자유 가군이 아닐 수 있다]
$p$가 소수이고 $P = p\mathbb{Z}$일 때 국소환 $R = \mathbb{Z}_P$는 분모가 $p$로 나누어떨어지지 않는 분수의 환입니다. $\mathbb{Q}$를 $R$-가군으로 봅시다. $\mathbb{Q}$는 $\mathbb{Z}$ 위에서 평탄하므로 평탄 가군의 (7)의 (ii)에 의해 $R$ 위에서도 평탄합니다. 그런데 $x = p \cdot \frac{x}{p}$이므로 $\mathfrak{m}\mathbb{Q} = \mathbb{Q}$이고 $\mathbb{Q}/\mathfrak{m}\mathbb{Q}$는 영가군입니다. $\mathbb{Q}$가 유한생성이면 최소 생성계의 길이가 $0$이어서 영가군이 되므로 $\mathbb{Q}$는 유한생성이 아니고, 자유 가군도 사영 가군도 아닙니다. 이때 (1)은 길이 $0$인 열에 대해서만 말합니다.
:::

:::counterexample[국소환이 아니면 유한생성 평탄 가군도 자유 가군이 아닐 수 있다]
$\mathbb{Z}_6$의 부분가군 $\{[0], [3]\}$은 유한생성 사영 가군의 (7)에서 본 사영 가군이므로 평탄합니다. 그러나 자유 가군은 아닙니다. $\mathbb{Z}_6$ 위의 자유 가군의 원소는 $6^n$개인데 이 가군의 원소는 $2$개이기 때문입니다.
:::

## 확인 질문

:::check[(1)의 거꾸로, 곧 $R$ 위에서 일차독립이면 류도 $k$ 위에서 일차독립인가?]
그렇지 않습니다. $R = \mathbb{Z}_P$($P = p\mathbb{Z}$)와 $M = R$에서 원소 하나 $x = p$를 봅시다. $R$는 정역이므로 $x$는 $R$ 위에서 일차독립입니다. 그러나 $x \in \mathfrak{m}M$이므로 류는 $0$이고 일차독립이 아닙니다.
:::

:::check[평탄한 $\mathbb{Z}$-가군의 몫가군은 평탄한가?]
늘 그렇지는 않습니다. $\mathbb{Q}$는 평탄하지만 그 몫가군 $\mathbb{Q}/\mathbb{Z}$는 평탄하지 않습니다. (4)가 말하는 것은 부분가군입니다. 주 아이디얼 정역에서는 꼬임이 없다는 성질이 부분가군으로 내려갑니다. 몫을 취하면 꼬임 원소가 새로 생길 수 있습니다.
:::
