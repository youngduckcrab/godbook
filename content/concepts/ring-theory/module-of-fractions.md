---
title: 분수가군
title_en: Modules of Fractions
aliases: [가군의 국소화, module of fractions, localization of a module]
kind: definition
field: ring-theory
msc: ["13B30", "13C05"]
level: undergrad
summary: R-가군 M 의 원소를 분자로, 곱셈에 닫힌 집합 S 의 원소를 분모로 하는 분수 x/s 전체 S⁻¹M 은 분수환 S⁻¹R 위의 가군이고, R-준동형은 분자에 적용하여 S⁻¹R-준동형으로 옮겨진다.
requires: [ring, module, module-homomorphism, kernel-and-image-of-module-homomorphism, generated-submodule, cyclic-module-and-annihilator, restriction-of-scalars, ring-of-fractions, operation-on-equivalence-classes, equivalence-classes-equal-iff-related, injective-surjective-bijective, subring, quotient-module, field-of-fractions]
sources:
  - ref: stacks-project-algebra
    loc: "절 Localization, lemma-localization-and-modules(태그 07JY), algebra.tex:1120–1136; 분수가군의 구성 algebra.tex:1138–1156, Definition 07JZ, algebra.tex:1158–1162; Lemma 07K0, algebra.tex:1170–1211; 준동형이 옮겨지는 것 algebra.tex:1326–1333"
    checked: original
    note: "출처는 M × S 위에서 (m, s) ∼ (n, t) 를 u(mt − ns) = 0 인 u ∈ S 가 있는 것으로 정한다. 스칼라배의 식은 m/s·n/t = mn/st 로 적혀 있고, 이 항목은 앞의 분자를 R 의 원소로 읽는다. 이 항목은 원소를 x, y 로 쓰고 스칼라를 왼쪽에 쓴다. 출처는 S⁻¹A-가군이 된다는 것을 'It is clear that this makes S⁻¹M an S⁻¹A-module' 이라고만 적으며, (1)의 증명이 그 확인을 쓴다. (2)의 사상과 (i)의 합성은 준동형이 옮겨지는 것을 적은 문단의 S⁻¹u(x/s 를 u(x)/s 로 보낸다)와 그 함자성이고, 출처는 'immediately checked' 라고만 적는다. (3)은 Lemma 07K0 과 견줄 수 있다. 출처의 그 보조정리는 S 의 모든 원소가 N 의 자기 동형으로 작용할 때 Hom_R(S⁻¹M, N) → Hom_R(M, N) 이 전단사라는 것이고, (3)의 (iii)이 그 내용이다. (3)의 (ii)의 조건을 갖는 R-가군은 lemma-localization-and-modules 가 S⁻¹R-가군과 같은 것으로 보는 가군이다. (4)의 (ii), (5), (6)은 정의에서 바로 증명했다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 국소화와 국소환의 진술을 끝의 경우와 인용한 번호로 다시 따지고 출처 메모를 원문과 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 [[ring|가환환]]이고 $S$가 $0 \notin S$인 곱셈에 닫힌 집합이라 하자. 곱셈에 닫힌 집합, 분수환 $S^{-1}R$, 분수 $\frac{a}{s}$, $\lambda_S$, $R_P$, $R_f$는 [[ring-of-fractions|곱셈에 닫힌 집합과 분수환]]의 것이다. $M$, $M'$, $M''$은 [[module|가군]]의 뜻에서 $R$-가군이고, $R$-준동형과 동형사상은 [[module-homomorphism|가군 준동형]]의 것, 생성과 유한생성은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이다.

**정의.** $M \times S$ 위의 관계 $\sim$를 다음과 같이 정한다: $(x, s) \sim (y, t)$인 것은 정확히 $u(tx - sy) = 0_M$인 $u \in S$가 있을 때이다. $(x, s)$의 [[operation-on-equivalence-classes|동치류]]를 $\frac{x}{s}$ 또는 $x/s$로 쓰고, 몫집합을 $S^{-1}M$으로 쓴다. 다음 두 식의 연산을 주고, 이것을 $S$를 분모로 하는 $M$의 **분수가군**(module of fractions)이라 한다($x, y \in M$, $a \in R$, $r, s, t \in S$).
$$
\frac{x}{s} + \frac{y}{t} = \frac{tx + sy}{st}, \qquad \frac{a}{r} \cdot \frac{x}{s} = \frac{ax}{rs}
$$
$S = R - P$($P$는 소 아이디얼)이면 $M_P$로, $S = \{f^n : n \ge 0\}$이면 $M_f$로 쓴다.

다음이 성립한다. 아래에서 $x, y \in M$, $s, t \in S$이다.

1. (잘 정해짐) $\sim$는 동치관계이고, 위의 두 연산은 잘 정해지며, 그것으로 $S^{-1}M$은 $S^{-1}R$-가군이다.
   - (i) $\frac{x}{s} = \frac{y}{t}$인 것은 정확히 $u(tx - sy) = 0_M$인 $u \in S$가 있을 때이다. $v \in S$이면 $\frac{vx}{vs} = \frac{x}{s}$이다.
   - (ii) 영원은 $\frac{0_M}{1}$이고, $\frac{x}{s} = 0$인 것은 정확히 $ux = 0_M$인 $u \in S$가 있을 때이다. $-\frac{x}{s} = \frac{-x}{s}$, $\frac{x}{s} + \frac{y}{s} = \frac{x + y}{s}$이다.
   - (iii) (공통 분모) $n \ge 0$이고 $z_1, \dots, z_n$이 $S^{-1}M$의 원소의 열이면, $1 \le k \le n$인 모든 $k$에서 $z_k = \frac{x_k}{s}$인 $s \in S$와 $M$의 원소의 열 $x_1, \dots, x_n$이 있다. 이때 $x = \sum_{k=1}^{n} x_k$로 두면 $\sum_{k=1}^{n} z_k = \frac{x}{s}$이다.
   - (iv) $M = R$이면 $S^{-1}M$은 $S^{-1}R$을 그 자신 위의 가군으로 본 것과 같다.
   - (v) $S^{-1}M$을 [[restriction-of-scalars|스칼라의 제한]]의 (1)로 $\lambda_S$를 따라 $R$-가군으로 보면 $a \in R$과 $\frac{x}{s}$의 스칼라배는 $\frac{ax}{s}$이고, 모든 $x \in M$에서 $\lambda_M(x) = \frac{x}{1}$인 함수 $\lambda_M : M \to S^{-1}M$은 $R$-준동형이다. $\operatorname{Ker} \lambda_M = \{x \in M : ux = 0_M$인 $u \in S$가 있다$\}$이다.
2. (준동형 옮기기) $\varphi : M \to M'$이 $R$-준동형이면, 모든 $x \in M$과 $s \in S$에서 $(S^{-1}\varphi)(\frac{x}{s}) = \frac{\varphi(x)}{s}$인 함수 $S^{-1}\varphi : S^{-1}M \to S^{-1}M'$이 정확히 하나 있고, 그것은 $S^{-1}R$-준동형이다. $S = R - P$이면 $\varphi_P$로 쓴다.
   - (i) $\varphi' : M' \to M''$이 $R$-준동형이면 $S^{-1}(\varphi' \circ \varphi) = (S^{-1}\varphi') \circ (S^{-1}\varphi)$이다. $S^{-1}i_M$은 $S^{-1}M$의 항등함수이다.
   - (ii) $\varphi$가 동형사상이면 $S^{-1}\varphi$도 동형사상이다. $\varphi$가 영 준동형이면 $S^{-1}\varphi$도 그렇다.
3. (뻗기)
   - (i) $L$이 $S^{-1}R$-가군이고, $L$을 $\lambda_S$를 따라 $R$-가군으로 보았을 때 $\varphi : M \to L$이 $R$-준동형이라 하자. $g \circ \lambda_M = \varphi$인 $S^{-1}R$-준동형 $g : S^{-1}M \to L$이 정확히 하나 있고, $g(\frac{x}{s}) = \frac{1}{s}\varphi(x)$이다.
   - (ii) $L$이 $R$-가군이고, 모든 $s \in S$에서 $y$를 $sy$로 보내는 함수 $L \to L$이 [[injective-surjective-bijective|전단사]]라 하자. 그러면 $\lambda_L : L \to S^{-1}L$은 전단사이다.
   - (iii) (ii)의 $L$과 $R$-준동형 $\varphi : M \to L$에 대하여, $g \circ \lambda_M = \varphi$인 $R$-준동형 $g : S^{-1}M \to L$이 정확히 하나 있다($S^{-1}M$은 $\lambda_S$를 따라 $R$-가군으로 본다).
4. (생성과 영가군)
   - (i) $x_1, \dots, x_n$이 $M$을 생성하면 $\frac{x_1}{1}, \dots, \frac{x_n}{1}$은 $S^{-1}R$-가군 $S^{-1}M$을 생성한다. 따라서 $M$이 유한생성 $R$-가군이면 $S^{-1}M$은 유한생성 $S^{-1}R$-가군이다.
   - (ii) $sM = \{0_M\}$인 $s \in S$가 있으면 $S^{-1}M = \{0\}$이다. $M$이 유한생성이면 거꾸로도 성립한다.
5. ($R^n$) $n$이 자연수이면, 모든 $a = (a_1, \dots, a_n) \in R^n$과 $s \in S$에서 $\frac{a}{s}$를 $\bigl(\frac{a_1}{s}, \dots, \frac{a_n}{s}\bigr)$으로 보내는 함수 $S^{-1}(R^n) \to (S^{-1}R)^n$이 정확히 하나 있고, 그것은 $S^{-1}R$-가군의 동형사상이다.
6. (더 큰 환) $B$가 단위원을 갖는 가환환이고 $R$이 $1_B \in R$인 $B$의 [[subring|부분환]]이라 하자. $B$를 포함 함수를 따라 $R$-가군으로 본다. $S$는 $0 \notin S$인 $B$의 곱셈에 닫힌 집합이기도 하고, 분수가군 $S^{-1}B$와 $B$의 분수환 $S^{-1}B$는 같은 집합과 같은 덧셈을 갖는다. 모든 $a \in R$과 $s \in S$에서 분수환 $S^{-1}R$의 $\frac{a}{s}$를 분수환 $S^{-1}B$의 $\frac{a}{s}$로 보내는 함수 $S^{-1}R \to S^{-1}B$가 정확히 하나 있고, 그것은 $1$을 $1$로 보내는 단사인 환 준동형이며, 분수가군 $S^{-1}B$의 스칼라배는 이 함수를 따라 본 것이다.
:::

:::english
Let $R$ be a commutative ring with unity and let $S$ be a multiplicative subset with $0 \notin S$. Multiplicative subsets, the ring of fractions $S^{-1}R$, fractions $\frac{a}{s}$, $\lambda_S$, $R_P$ and $R_f$ are as in multiplicative sets and rings of fractions. $M$, $M'$, $M''$ are $R$-modules in the sense of modules; $R$-homomorphisms and isomorphisms are as in module homomorphisms, and generation and finite generation are as in generated submodules.

**Definition.** Define a relation $\sim$ on $M \times S$ as follows: $(x, s) \sim (y, t)$ exactly when there is $u \in S$ with $u(tx - sy) = 0_M$. The equivalence class of $(x, s)$ is written $\frac{x}{s}$ or $x/s$, and the quotient set is written $S^{-1}M$. With the operations given by the following two formulas it is called the **module of fractions** of $M$ with denominators in $S$ ($x, y \in M$, $a \in R$, $r, s, t \in S$).
$$
\frac{x}{s} + \frac{y}{t} = \frac{tx + sy}{st}, \qquad \frac{a}{r} \cdot \frac{x}{s} = \frac{ax}{rs}
$$
We write $M_P$ if $S = R - P$ ($P$ a prime ideal), and $M_f$ if $S = \{f^n : n \ge 0\}$.

The following hold. Below, $x, y \in M$ and $s, t \in S$.

1. (Well-definedness) $\sim$ is an equivalence relation, the two operations above are well defined, and with them $S^{-1}M$ is an $S^{-1}R$-module.
   - (i) $\frac{x}{s} = \frac{y}{t}$ exactly when there is $u \in S$ with $u(tx - sy) = 0_M$. If $v \in S$, then $\frac{vx}{vs} = \frac{x}{s}$.
   - (ii) The zero element is $\frac{0_M}{1}$, and $\frac{x}{s} = 0$ exactly when there is $u \in S$ with $ux = 0_M$. We have $-\frac{x}{s} = \frac{-x}{s}$ and $\frac{x}{s} + \frac{y}{s} = \frac{x + y}{s}$.
   - (iii) (Common denominator) If $n \ge 0$ and $z_1, \dots, z_n$ is a sequence of elements of $S^{-1}M$, then there are $s \in S$ and a sequence $x_1, \dots, x_n$ of elements of $M$ with $z_k = \frac{x_k}{s}$ for all $k$ with $1 \le k \le n$. Then, with $x = \sum_{k=1}^{n} x_k$, we have $\sum_{k=1}^{n} z_k = \frac{x}{s}$.
   - (iv) If $M = R$, then $S^{-1}M$ is the same as $S^{-1}R$ viewed as a module over itself.
   - (v) If $S^{-1}M$ is viewed as an $R$-module along $\lambda_S$ by (1) of restriction of scalars, then the scalar multiple of $\frac{x}{s}$ by $a \in R$ is $\frac{ax}{s}$, and the function $\lambda_M : M \to S^{-1}M$ with $\lambda_M(x) = \frac{x}{1}$ for all $x \in M$ is an $R$-homomorphism. We have $\operatorname{Ker} \lambda_M = \{x \in M :$ there is $u \in S$ with $ux = 0_M\}$.
2. (Transporting homomorphisms) If $\varphi : M \to M'$ is an $R$-homomorphism, there is exactly one function $S^{-1}\varphi : S^{-1}M \to S^{-1}M'$ with $(S^{-1}\varphi)(\frac{x}{s}) = \frac{\varphi(x)}{s}$ for all $x \in M$ and $s \in S$, and it is an $S^{-1}R$-homomorphism. If $S = R - P$ we write $\varphi_P$.
   - (i) If $\varphi' : M' \to M''$ is an $R$-homomorphism, then $S^{-1}(\varphi' \circ \varphi) = (S^{-1}\varphi') \circ (S^{-1}\varphi)$. The map $S^{-1}i_M$ is the identity function of $S^{-1}M$.
   - (ii) If $\varphi$ is an isomorphism, so is $S^{-1}\varphi$. If $\varphi$ is the zero homomorphism, so is $S^{-1}\varphi$.
3. (Extension)
   - (i) Let $L$ be an $S^{-1}R$-module, and let $\varphi : M \to L$ be an $R$-homomorphism when $L$ is viewed as an $R$-module along $\lambda_S$. There is exactly one $S^{-1}R$-homomorphism $g : S^{-1}M \to L$ with $g \circ \lambda_M = \varphi$, and $g(\frac{x}{s}) = \frac{1}{s}\varphi(x)$.
   - (ii) Let $L$ be an $R$-module such that for every $s \in S$ the function $L \to L$ sending $y$ to $sy$ is bijective. Then $\lambda_L : L \to S^{-1}L$ is bijective.
   - (iii) For $L$ as in (ii) and an $R$-homomorphism $\varphi : M \to L$, there is exactly one $R$-homomorphism $g : S^{-1}M \to L$ with $g \circ \lambda_M = \varphi$ ($S^{-1}M$ is viewed as an $R$-module along $\lambda_S$).
4. (Generation and the zero module)
   - (i) If $x_1, \dots, x_n$ generate $M$, then $\frac{x_1}{1}, \dots, \frac{x_n}{1}$ generate the $S^{-1}R$-module $S^{-1}M$. Hence if $M$ is a finitely generated $R$-module, then $S^{-1}M$ is a finitely generated $S^{-1}R$-module.
   - (ii) If there is $s \in S$ with $sM = \{0_M\}$, then $S^{-1}M = \{0\}$. If $M$ is finitely generated, the converse holds as well.
5. ($R^n$) If $n$ is a natural number, there is exactly one function $S^{-1}(R^n) \to (S^{-1}R)^n$ sending $\frac{a}{s}$ to $\bigl(\frac{a_1}{s}, \dots, \frac{a_n}{s}\bigr)$ for all $a = (a_1, \dots, a_n) \in R^n$ and $s \in S$, and it is an isomorphism of $S^{-1}R$-modules.
6. (Larger rings) Let $B$ be a commutative ring with unity and let $R$ be a subring of $B$ with $1_B \in R$. View $B$ as an $R$-module along the inclusion. Then $S$ is also a multiplicative subset of $B$ with $0 \notin S$, and the module of fractions $S^{-1}B$ and the ring of fractions $S^{-1}B$ of $B$ have the same underlying set and the same addition. There is exactly one function $S^{-1}R \to S^{-1}B$ sending $\frac{a}{s}$ in the ring of fractions $S^{-1}R$ to $\frac{a}{s}$ in the ring of fractions $S^{-1}B$ for all $a \in R$ and $s \in S$; it is an injective ring homomorphism sending $1$ to $1$, and the scalar multiplication of the module of fractions $S^{-1}B$ is the one taken along this function.
:::

## 직관

분수환에서는 분자와 분모가 모두 $R$의 원소였습니다. 분자만 가군 $M$의 원소로 바꾸면 분수가군이 됩니다. 벡터를 수로 나누어 $\frac{1}{2}v$를 만드는 것처럼, $M$의 원소를 $S$의 원소로 나눌 수 있게 하는 것입니다. 벡터공간과 다른 점은 $M$의 원소가 사라질 수 있다는 것입니다. $ux = 0_M$인 $u \in S$가 있으면, $u$로 나눌 수 있게 된 순간 $x$가 $0$이 됩니다. $\mathbb{Z}$-가군 $\mathbb{Z}_6$에서 $2$를 분모로 허락하면 $[3]$이 사라지는 것이 그 예입니다.

(2)는 준동형이 분자에만 작용한다는 것이고, 이 덕분에 $R$-가군 사이의 관계를 $S^{-1}R$-가군 사이의 관계로 그대로 옮길 수 있습니다. (3)은 [[ring-of-fractions|분수환]]에서 다른 환으로 가는 준동형을 정하는 것과 같은 생각입니다. 이미 $S$의 원소로 나눌 수 있는 가군으로 가는 준동형은 분수까지 한 가지로 뻗습니다.

(4)의 (ii)는 유한생성이 왜 자주 가정되는지를 보여 줍니다. $S^{-1}M = \{0\}$이라는 말은 원소마다 자기를 죽이는 분모가 있다는 뜻입니다. 생성원이 유한 개이면 그 분모들을 곱해 모든 원소를 한꺼번에 죽이는 분모를 얻습니다. 유한생성이 아니면 이렇게 곱할 수 없고, 아래의 반례처럼 그런 분모가 없을 수 있습니다.

:::remark[(1)–(6)의 증명]
**1.** $1(sx - sx) = 0_M$이므로 $\sim$는 반사적이고, $u(tx - sy) = 0_M$이면 $u(sy - tx) = 0_M$이므로 대칭이다. $u(tx - sy) = 0_M$, $v(wy - tz) = 0_M$($u, v \in S$)이면
$$
\begin{aligned}
&uvt(wx - sz) \\
&\quad = vw \cdot u(tx - sy) + us \cdot v(wy - tz) \\
&\quad = 0_M
\end{aligned}
$$
이고 $uvt \in S$이므로 추이적이다. 이제 (i)의 앞은 [[equivalence-classes-equal-iff-related|동치류가 같을 조건]]이고, 뒤는 $s(vx) - (vs)x = 0_M$에서 나온다.

(연산) $\frac{x}{s} = \frac{x'}{s'}$이고 $u(s'x - sx') = 0_M$, $u \in S$라 하자. $\frac{y}{t} \in S^{-1}M$이면
$$
\begin{aligned}
&(s't)(tx + sy) - (st)(tx' + s'y) \\
&\quad = t^2(s'x - sx')
\end{aligned}
$$
이고 여기에 $u$를 곱하면 $0_M$이므로 $\frac{tx + sy}{st} = \frac{tx' + s'y}{s't}$이다. 식 $\frac{tx + sy}{st}$은 두 분수의 자리를 바꾸어도 같으므로 덧셈은 잘 정해진다. 스칼라배에서는 $(rs')(ax) - (rs)(ax') = ra(s'x - sx')$이므로 값이 $\frac{x}{s}$의 표현에 상관없다. $\frac{a}{r} = \frac{a'}{r'}$이고 $u(ar' - a'r) = 0$, $u \in S$이면 $u\bigl((r's)(ax) - (rs)(a'x)\bigr) = s\,u(ar' - a'r)x = 0_M$이므로 $\frac{a}{r}$의 표현에도 상관없다.

(가군) $\frac{x}{s} + \bigl(\frac{y}{t} + \frac{z}{w}\bigr)$와 $\bigl(\frac{x}{s} + \frac{y}{t}\bigr) + \frac{z}{w}$는 둘 다 $\frac{twx + swy + stz}{stw}$이고, $\frac{x}{s} + \frac{0_M}{1} = \frac{x}{s}$이다. (i)에 의해 $\frac{x}{s} + \frac{y}{s} = \frac{s(x + y)}{ss} = \frac{x + y}{s}$이고 $\frac{0_M}{s} = \frac{s0_M}{s1} = \frac{0_M}{1}$이므로, $\frac{-x}{s}$는 $\frac{x}{s}$의 덧셈의 역원이다. 두 분수의 분모는 (i)로 같게 고칠 수 있으므로, 분배에 관한 두 조건은
$$
\begin{aligned}
&\frac{a}{r}\Bigl(\frac{x}{s} + \frac{y}{s}\Bigr) = \frac{ax + ay}{rs} \\
&\quad = \frac{a}{r} \cdot \frac{x}{s} + \frac{a}{r} \cdot \frac{y}{s}, \\
&\Bigl(\frac{a}{r} + \frac{b}{r}\Bigr)\frac{x}{s} = \frac{ax + bx}{rs} \\
&\quad = \frac{a}{r} \cdot \frac{x}{s} + \frac{b}{r} \cdot \frac{x}{s}
\end{aligned}
$$
에서 나온다. $\frac{a}{r}\bigl(\frac{b}{t} \cdot \frac{x}{s}\bigr) = \frac{abx}{rts} = \bigl(\frac{a}{r} \cdot \frac{b}{t}\bigr)\frac{x}{s}$이고 $\frac{1}{1} \cdot \frac{x}{s} = \frac{x}{s}$이다.

(ii) $\frac{x}{s} = \frac{0_M}{1}$인 것은 (i)에 의해 정확히 $u(1x - s0_M) = ux = 0_M$인 $u \in S$가 있을 때이다. 나머지는 위에서 보였다.

(iii) $n$에 대한 귀납법이다. $n = 0$이면 $s = 1$로 둔다. $z_k = \frac{x_k}{s}$($k \le n$)이고 $z_{n+1} = \frac{y}{t}$이면 $z_k = \frac{tx_k}{st}$, $z_{n+1} = \frac{sy}{st}$이다. 합의 식은 분모가 같은 분수의 덧셈을 되풀이한 것이다.

(iv) $M = R$이면 관계 $u(ta - sb) = 0$은 분수환의 관계와 같고 두 연산의 식도 같다.

(v) $\frac{a}{1} \cdot \frac{x}{s} = \frac{ax}{s}$이다. $\frac{ax + y}{1} = \frac{a}{1} \cdot \frac{x}{1} + \frac{y}{1}$이므로 [[module-homomorphism|가군 준동형]]의 (2)에 의해 $\lambda_M$은 $R$-준동형이고, 핵은 (ii)에서 나온다.

**2.** $u(tx - sy) = 0_M$이면 $u(t\varphi(x) - s\varphi(y)) = \varphi(0_M) = 0_{M'}$이므로 값이 표현에 상관없고, 값이 모두 정해져 있으므로 함수는 하나뿐이다. $S^{-1}\varphi$는 분모가 같은 두 분수의 합 $\frac{x + y}{s}$를 $\frac{\varphi(x) + \varphi(y)}{s}$로, $\frac{a}{r} \cdot \frac{x}{s} = \frac{ax}{rs}$를 $\frac{a\varphi(x)}{rs}$로 보내므로 $S^{-1}R$-준동형이다. (i)은 $\frac{x}{s}$에서의 양쪽 값이 $\frac{\varphi'(\varphi(x))}{s}$로 같고, 항등함수에서는 $\frac{x}{s}$인 데서 나온다. (ii) $\varphi$가 동형사상이면 (i)에 의해 $S^{-1}(\varphi^{-1})$이 $S^{-1}\varphi$의 양쪽 역이다. 영 준동형이면 값이 $\frac{0_{M'}}{s} = 0$이다.

**3.** (i) $g$가 그런 준동형이면 $g(\frac{x}{s}) = g(\frac{1}{s} \cdot \frac{x}{1}) = \frac{1}{s}\varphi(x)$이므로 많아야 하나이다. $u(tx - sy) = 0_M$이면 $L$에서 $\frac{u}{1}\bigl(\frac{t}{1}\varphi(x) - \frac{s}{1}\varphi(y)\bigr) = 0_L$이다. 양변에 $\frac{1}{ust}$을 곱하면 $\frac{1}{s}\varphi(x) = \frac{1}{t}\varphi(y)$이므로 식으로 함수 $g$가 정해진다. $g(\frac{x}{s} + \frac{y}{s}) = \frac{1}{s}\varphi(x + y) = g(\frac{x}{s}) + g(\frac{y}{s})$이고 $g(\frac{a}{r} \cdot \frac{x}{s}) = \frac{1}{rs}\varphi(ax) = \frac{a}{r}\bigl(\frac{1}{s}\varphi(x)\bigr)$이므로 $S^{-1}R$-준동형이다.

(ii) $\lambda_L(y) = 0$이면 $uy = 0_L$인 $u \in S$가 있고, $u$를 곱하는 함수가 단사이므로 $y = 0_L$이다. $\frac{y}{s} \in S^{-1}L$이면 $sy' = y$인 $y' \in L$이 있어 $\frac{y}{s} = \frac{sy'}{s} = \lambda_L(y')$이다.

(iii) (2)의 $S^{-1}\varphi : S^{-1}M \to S^{-1}L$은 $\lambda_S$를 따라 보면 $R$-준동형이다. (ii)와 가군 준동형의 (4)에 의해 $\lambda_L^{-1}$은 $R$-준동형이고, $g = \lambda_L^{-1} \circ S^{-1}\varphi$로 두면 $g(\frac{x}{1}) = \lambda_L^{-1}(\frac{\varphi(x)}{1}) = \varphi(x)$이다. $g'$도 그런 $R$-준동형이면 $s\,g'(\frac{x}{s}) = g'(\frac{x}{1}) = \varphi(x) = s\,g(\frac{x}{s})$이고 $s$를 곱하는 함수가 단사이므로 $g' = g$이다.

**4.** (i) $x = \sum_{k=1}^{n} r_k x_k$이면 $\frac{x}{s} = \frac{1}{s}\sum_{k=1}^{n} \frac{r_k}{1} \cdot \frac{x_k}{1} = \sum_{k=1}^{n} \frac{r_k}{s} \cdot \frac{x_k}{1}$이다($n = 0$이면 $x = 0_M$이고 양쪽이 $0$이다).

(ii) $sM = \{0_M\}$, $s \in S$이면 (1)의 (ii)에 의해 모든 $\frac{x}{t}$가 $0$이다. 거꾸로 $x_1, \dots, x_n$이 $M$을 생성하고 $S^{-1}M = \{0\}$이라 하자. $1 \le k \le n$인 모든 $k$에서 $sx_k = 0_M$인 $s \in S$가 있음을 열의 길이 $n$에 대한 귀납법으로 보인다. $n = 0$이면 $s = 1$이다. 처음 $n$개를 모두 $0_M$으로 만드는 $s' \in S$가 있으면, $\frac{x_{n+1}}{1} = 0$에서 $ux_{n+1} = 0_M$인 $u \in S$를 얻고, $s'u \in S$가 $n + 1$개를 모두 $0_M$으로 만든다. 이렇게 얻은 $s$는 [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 (2)에 의해 $\operatorname{Ann}_R(M)$에 속한다. 곧 $sM = \{0_M\}$이다.

**5.** $a, b \in R^n$이라 하자. $u(ta - sb) = 0$이면 성분마다 $u(ta_i - sb_i) = 0$이므로 $\frac{a_i}{s} = \frac{b_i}{t}$이고, 진술의 함수가 잘 정해진다. 두 연산의 식이 성분마다 같으므로 $S^{-1}R$-준동형이다. $\frac{a}{s}$가 $0$으로 가면 $i$마다 $u_i a_i = 0$인 $u_i \in S$가 있고, (4)의 (ii)의 귀납법처럼 모든 $i$에서 $ua_i = 0$인 $u \in S$를 얻으므로 $\frac{a}{s} = 0$이다. 따라서 핵이 $\{0\}$이고 단사이다([[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (3)). $(z_1, \dots, z_n) \in (S^{-1}R)^n$이면 분수환의 (3)의 (iii)에 의해 모든 $i$에서 $z_i = \frac{a_i}{s}$인 공통의 $s \in S$가 있으므로 이 원소는 $\frac{a}{s}$의 상이다. 따라서 전사이다.

**6.** $R$의 연산은 $B$의 연산을 제한한 것이므로 $S$는 $B$에서도 곱셈에 닫힌 집합이다. $R$-가군 $B$로 만든 관계 $u(tx - sy) = 0$과 덧셈의 식은 분수환 $S^{-1}B$의 것과 같다. $a, b \in R$이면 $u(at - bs) = 0$이라는 식은 $R$에서나 $B$에서나 같은 식이므로, 진술의 함수는 잘 정해지고 단사이다. 두 환의 연산의 식이 같으므로 환 준동형이고 $\frac{1}{1}$은 $\frac{1}{1}$로 간다. 스칼라배 $\frac{a}{r} \cdot \frac{x}{s} = \frac{ax}{rs}$는 분수환 $S^{-1}B$에서 $\frac{a}{r}$와 $\frac{x}{s}$의 곱이다.
:::

## 예시와 반례

:::example[ℤ-가군 ℤ₁₂ 에서 2 의 거듭제곱을 분모로 허락하기]
$R = \mathbb{Z}$, $M = \mathbb{Z}_{12}$, $S = \{2^n : n \ge 0\}$이라 합시다. $4 \cdot [3] = [0]$이므로 (1)의 (ii)에 의해 $\frac{[3]}{1} = 0$입니다. $[k]$가 $S$의 어떤 원소를 곱해 $[0]$이 되는 것은 정확히 $3 \mid k$일 때이므로, $\operatorname{Ker} \lambda_M = \{[0], [3], [6], [9]\}$입니다.

$\frac{[1]}{2} = \frac{[2]}{1}$입니다. $4(1 \cdot [1] - 2 \cdot [2]) = 4 \cdot [-3] = [-12] = [0]$이기 때문입니다. 양변에 $\frac{k}{1}$를 곱하면 $\frac{[k]}{2} = \frac{[2k]}{1}$이고, 이것을 되풀이하면 분모를 모두 없앨 수 있습니다. 그래서 $S^{-1}M$의 원소는 $\frac{[0]}{1}, \frac{[1]}{1}, \frac{[2]}{1}$의 셋입니다.
:::

:::example[모든 원소가 사라지는 유한생성 가군]
$R = \mathbb{Z}$, $M = \mathbb{Z}_{12}$이고 $S = \{6^n : n \ge 0\}$이면 $36M = \{0_M\}$이므로 (4)의 (ii)에 의해 $S^{-1}M = \{0\}$입니다. $S = \{5^n : n \ge 0\}$이면 $5$는 $12$와 서로소라 모든 $n$에서 $5^n \cdot [1] \ne [0]$이므로 $S^{-1}M \ne \{0\}$입니다.
:::

:::counterexample[유한생성이 아닐 때 한꺼번에 죽이는 분모]
$K = \operatorname{Frac} \mathbb{Z}$([[field-of-fractions|분수체]])를 $\iota_{\mathbb{Z}}$를 따라 $\mathbb{Z}$-가군으로 보고, 그 부분가군 $N = \iota_{\mathbb{Z}}(\mathbb{Z})$로 나눈 [[quotient-module|몫가군]] $M = K/N$을 생각합니다. $S = \mathbb{Z} - \{0\}$으로 둡니다.

$M$의 원소는 $z = [(a, b)] + N$($b \ne 0$) 꼴이고 $bz = \iota_{\mathbb{Z}}(a) + N = N$이므로, 원소마다 자기를 죽이는 $b \in S$가 있습니다. 따라서 $S^{-1}M = \{0\}$입니다. 그러나 $s \in S$이면 $s\bigl([(1, 2s)] + N\bigr) = [(1, 2)] + N \ne N$입니다. $\mathbb{Z}$에서 $2$가 $1$을 나누지 않아 $[(1, 2)]$가 $N$에 속하지 않기 때문입니다. 그러므로 $sM = \{0_M\}$인 $s \in S$는 없습니다. (4)의 (ii)에 의해 $M$은 유한생성이 아닙니다.
:::

## 확인 질문

:::check[ℤ-가군 ℤ₁₀ 에서 S 가 홀수 전체이면 분모가 1 인 두 분수 2/1 과 5/1 은 0 인가?]
$\frac{[2]}{1}$은 $0$입니다. $5 \in S$이고 $5 \cdot [2] = [10] = [0]$이기 때문입니다. $\frac{[5]}{1}$은 $0$이 아닙니다. $u$가 홀수이면 $u \cdot [5] = [5u]$인데 $5u$는 홀수라 $10$의 배수가 아닙니다.
:::

:::check[S⁻¹φ 가 영 준동형이면 φ 도 영 준동형인가?]
아닙니다. $\mathbb{Z}$-가군 $\mathbb{Z}_2$의 항등함수 $\varphi$와 $S = \{2^n : n \ge 0\}$을 봅시다. $2\mathbb{Z}_2 = \{[0]\}$이므로 $S^{-1}\mathbb{Z}_2 = \{0\}$이고 $S^{-1}\varphi$는 영 준동형이지만 $\varphi$는 아닙니다.
:::
