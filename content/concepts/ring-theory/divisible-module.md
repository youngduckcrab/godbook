---
title: 나눌 수 있는 가군
title_en: Divisible Modules
aliases: [나눌 수 있는 가군, 나눌 수 있는 아벨군, 가분 가군, divisible module, divisible group, "ℚ/ℤ 로의 준동형"]
kind: theorem
field: ring-theory
msc: ["13C11", "20K30"]
level: undergrad
summary: "영이 아닌 스칼라로 언제나 나눌 수 있는 가군을 다룬다. 주 아이디얼 정역 위에서는 이 성질이 바에르 조건과 같다. 유한생성 아벨군의 원소를 ℚ/ℤ 로의 준동형으로 구별하고, 원소의 열로 이를 수 있는 아벨군까지 ℚ 와 ℚ/ℤ 로의 준동형을 규칙을 정해 넓힌다."
requires: [ideal, integral-domain, field, polynomial-ring, integers-modulo-n, division-theorem, well-ordering-principle, factorial, number-of-functions, lagrange-theorem, order-divides-group-order, recursion-theorem, rational-numbers-field, field-of-fractions, principal-ideal-domain, nakayama-lemma, monic-relation-of-an-endomorphism, module, restriction-of-scalars, modules-vector-spaces-and-abelian-groups, generated-submodule, quotient-module, cyclic-module-and-annihilator, direct-sum-of-modules, exact-sequence-of-modules, module-of-homomorphisms, projective-ideals, baer-condition]
proof: full
sources:
  - ref: stacks-project-more-algebra
    loc: "Injective abelian groups 절(Section 01D6), Lemma 01D7, more-algebra.tex:13639–13699; Injective modules 절(Section 01D8), Lemma 01DB, 13898–13912"
    checked: original
    note: "출처는 아벨군이 나눌 수 있다는 것과 단사 대상이라는 것이 같음을 초른의 보조정리로 증명한다. (1)은 이것을 정역과 주 아이디얼 정역에서 바에르 조건으로 적은 것이고, 나눌 수 있는 가군이 아니면 확장이 없다는 앞 문단의 논법을 쓴다. (5)의 한 단계는 출처의 마지막 문단, 곧 nx 가 부분군에 드는 가장 작은 n 으로 값을 정하는 단계이다. 여기서는 그 값을 고르는 규칙 γ 를 정해 두고 재귀 정리로 이어 붙이므로 출처의 진술보다 좁은 가군에 관한 것이다. Lemma 01DB 의 증명은 0 이 아닌 원소가 생성한 순환 부분군에서 ℚ/ℤ 로 가는 준동형을 전체로 넓혀 그 원소를 0 이 아닌 값으로 보낸다. (4)의 (i)이 유한생성인 경우의 같은 논법이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$D$가 [[integral-domain|정역]]이라 하자. $D$-가군은 [[module|가군]]의 것, 바에르 조건과 확장은 [[baer-condition|바에르 조건과 준동형의 확장]]의 것, 유한생성과 $\operatorname{span}$은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것, 몫가군은 [[quotient-module|몫가군]]의 것, 직합은 [[direct-sum-of-modules|가군의 유한 직합]]의 것, $\operatorname{ModHom}$은 [[module-of-homomorphisms|준동형의 가군]]의 것이다. $F = \operatorname{Frac} D$와 $\iota = \iota_D : D \to F$는 [[field-of-fractions|분수체]]의 것이고, $F$는 [[restriction-of-scalars|스칼라의 제한]]의 (1)로 $\iota$를 따라 $D$-가군으로 본다. 곧 $d \in D$와 $z \in F$의 스칼라배는 $\iota(d)z$이다.

**나눌 수 있는 가군.** $D$-가군 $E$가 **나눌 수 있는 가군**(divisible module)인 것은 정확히 $0$이 아닌 모든 $d \in D$와 모든 $y \in E$에 대하여 $dy' = y$인 $y' \in E$가 있을 때이다.

아벨군은 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)로 $\mathbb{Z}$-가군으로 본다. $\mathbb{Q}$는 [[rational-numbers-field|유리수체]]의 것이고, $\mathbb{Z}$-가군 $\mathbb{Q}$의 부분가군 $\mathbb{Z}$에 대한 몫가군 $\mathbb{Q}/\mathbb{Z}$에서 $\overline{q} = q + \mathbb{Z}$로 쓴다.

1. (바에르 조건) $E$가 바에르 조건을 만족하는 $D$-가군이면 $E$는 나눌 수 있는 가군이다. $D$가 [[principal-ideal-domain|주 아이디얼 정역]]이면 거꾸로 나눌 수 있는 $D$-가군은 바에르 조건을 만족한다.
2. (만드는 법)
   - (i) 나눌 수 있는 가군의 몫가군은 나눌 수 있는 가군이다. $n \ge 0$이고 $E_1, \dots, E_n$이 $D$-가군의 열이면, $\bigoplus_{k=1}^{n} E_k$가 나눌 수 있는 가군인 것은 정확히 모든 $E_k$가 나눌 수 있는 가군일 때이다.
   - (ii) $D$-가군 $F$는 바에르 조건을 만족하고, 따라서 나눌 수 있는 가군이다. $F/\iota(D)$는 나눌 수 있는 가군이다.
   - (iii) $\mathbb{Z}$-가군 $\mathbb{Q}$와 $\mathbb{Q}/\mathbb{Z}$는 바에르 조건을 만족한다.
3. (유한생성인 경우) $D$가 체가 아니고 $E$가 유한생성이며 나눌 수 있는 $D$-가군이면 $E$는 영가군이다. 특히 $\mathbb{Z}$-가군 $\mathbb{Z}$와, 원소가 둘 이상인 유한 아벨군은 나눌 수 있는 가군이 아니다.
4. ($\mathbb{Q}/\mathbb{Z}$로의 준동형)
   - (i) $M$이 유한생성 아벨군이고 $x \in M$이 $0$이 아니면, $f(x) \ne 0$인 $f \in \operatorname{ModHom}_{\mathbb{Z}}(M, \mathbb{Q}/\mathbb{Z})$가 있다.
   - (ii) $G$가 유한 아벨군이면 $\operatorname{ModHom}_{\mathbb{Z}}(G, \mathbb{Q}/\mathbb{Z})$는 유한집합이고 원소의 개수가 $|G|$이다.
5. (규칙을 정해 넓히기) $E$가 $\mathbb{Z}$-가군이고, 모든 $d \in \mathbb{N}$과 $y \in E$에서 $d\,\gamma(d, y) = y$인 함수 $\gamma : \mathbb{N} \times E \to E$가 주어졌다고 하자. $N$이 $\mathbb{Z}$-가군 $M$의 부분가군이고 $m : \mathbb{N} \to M$이 함수이며($m(k)$를 $m_k$로 쓴다), $k \ge 0$에서 $N_k = N + \operatorname{span}_{\mathbb{Z}}(m_1, \dots, m_k)$로 두자. 모든 $x \in M$이 어떤 $N_k$에 속한다고 하자.
   - (i) 모든 $\mathbb{Z}$-준동형 $N \to E$는 $M$으로의 확장을 갖는다.
   - (ii) $E = \mathbb{Q}$이면 $\gamma(d, y) = y/d$가, $E = \mathbb{Q}/\mathbb{Z}$이면 $\gamma(d, y) = \overline{q/d}$($q$는 $\overline{q} = y$이고 $0 \le q < 1$인 하나뿐인 유리수)가 위의 조건을 만족한다. 따라서 $\mathbb{Q}$와 $\mathbb{Q}/\mathbb{Z}$로 가는 준동형에는 (i)을 쓸 수 있다.
6. (주 아이디얼 정역이 아닐 때) $p, q \in D$가 $0$이 아니고, $p \mid qb$인 모든 $b \in D$에서 $p \mid b$이며, $pD + qD \ne D$라 하자($\mid$는 [[polynomial-ring|다항식환]]의 (6)의 나누어떨어짐이다). 그러면 $F/\iota(D)$는 나눌 수 있는 가군이지만 바에르 조건을 만족하지 않는다. $D = \mathbb{Z}[X]$, $p = 2$, $q = X$가 이런 경우이다.
:::

:::english
Let $D$ be an integral domain. $D$-modules are those of the entry on modules, Baer's condition and extensions are those of the entry on Baer's condition, finitely generated and $\operatorname{span}$ are those of the entry on generated submodules, quotient modules are those of the entry on quotient modules, direct sums are those of the entry on finite direct sums, and $\operatorname{ModHom}$ is that of the entry on modules of homomorphisms. $F = \operatorname{Frac} D$ and $\iota = \iota_D : D \to F$ are those of the entry on fields of fractions, and $F$ is regarded as a $D$-module along $\iota$ by (1) of the entry on restriction of scalars. That is, the scalar multiple of $z \in F$ by $d \in D$ is $\iota(d)z$.

**Divisible modules.** A $D$-module $E$ is a **divisible module** if and only if for every nonzero $d \in D$ and every $y \in E$ there is $y' \in E$ with $dy' = y$.

Abelian groups are regarded as $\mathbb{Z}$-modules by (2) of the entry on modules, vector spaces and abelian groups. $\mathbb{Q}$ is that of the entry on the field of rational numbers, and in the quotient module $\mathbb{Q}/\mathbb{Z}$ of the $\mathbb{Z}$-module $\mathbb{Q}$ by its submodule $\mathbb{Z}$ we write $\overline{q} = q + \mathbb{Z}$.

1. (Baer's condition) If $E$ is a $D$-module satisfying Baer's condition, then $E$ is a divisible module. If $D$ is a principal ideal domain, then conversely every divisible $D$-module satisfies Baer's condition.
2. (Constructions)
   - (i) Quotient modules of divisible modules are divisible modules. If $n \ge 0$ and $E_1, \dots, E_n$ is a sequence of $D$-modules, $\bigoplus_{k=1}^{n} E_k$ is a divisible module if and only if every $E_k$ is a divisible module.
   - (ii) The $D$-module $F$ satisfies Baer's condition, and hence is a divisible module. $F/\iota(D)$ is a divisible module.
   - (iii) The $\mathbb{Z}$-modules $\mathbb{Q}$ and $\mathbb{Q}/\mathbb{Z}$ satisfy Baer's condition.
3. (The finitely generated case) If $D$ is not a field and $E$ is a finitely generated divisible $D$-module, then $E$ is the zero module. In particular, the $\mathbb{Z}$-module $\mathbb{Z}$ and finite abelian groups with at least two elements are not divisible modules.
4. (Homomorphisms to $\mathbb{Q}/\mathbb{Z}$)
   - (i) If $M$ is a finitely generated abelian group and $x \in M$ is nonzero, there is $f \in \operatorname{ModHom}_{\mathbb{Z}}(M, \mathbb{Q}/\mathbb{Z})$ with $f(x) \ne 0$.
   - (ii) If $G$ is a finite abelian group, $\operatorname{ModHom}_{\mathbb{Z}}(G, \mathbb{Q}/\mathbb{Z})$ is a finite set with $|G|$ elements.
5. (Extending by a fixed rule) Let $E$ be a $\mathbb{Z}$-module and suppose given a function $\gamma : \mathbb{N} \times E \to E$ with $d\,\gamma(d, y) = y$ for all $d \in \mathbb{N}$ and $y \in E$. Let $N$ be a submodule of a $\mathbb{Z}$-module $M$, let $m : \mathbb{N} \to M$ be a function (we write $m_k$ for $m(k)$), and put $N_k = N + \operatorname{span}_{\mathbb{Z}}(m_1, \dots, m_k)$ for $k \ge 0$. Suppose every $x \in M$ belongs to some $N_k$.
   - (i) Every $\mathbb{Z}$-homomorphism $N \to E$ has an extension to $M$.
   - (ii) If $E = \mathbb{Q}$, then $\gamma(d, y) = y/d$, and if $E = \mathbb{Q}/\mathbb{Z}$, then $\gamma(d, y) = \overline{q/d}$ (where $q$ is the unique rational number with $\overline{q} = y$ and $0 \le q < 1$) satisfies the condition above. Hence (i) applies to homomorphisms to $\mathbb{Q}$ and $\mathbb{Q}/\mathbb{Z}$.
6. (When $D$ is not a principal ideal domain) Let $p, q \in D$ be nonzero, suppose $p \mid b$ for all $b \in D$ with $p \mid qb$, and suppose $pD + qD \ne D$ ($\mid$ is the divisibility of (6) of the entry on polynomial rings). Then $F/\iota(D)$ is a divisible module but does not satisfy Baer's condition. $D = \mathbb{Z}[X]$, $p = 2$, $q = X$ is such a case.
:::

## 직관

바에르 조건은 아이디얼마다 확장이 있는지를 묻습니다. 정역의 주 아이디얼 $dD$에서 나가는 준동형은 $d$의 값 $y$ 하나로 정해지고, 그것을 $D$로 넓히는 것은 $dy' = y$인 $y'$을 찾는 일입니다. 곧 $y$를 $d$로 나누는 일입니다. 모든 아이디얼이 주 아이디얼이면 나눌 수 있다는 것만으로 바에르 조건이 됩니다.

나눌 수 있는 가군은 큽니다. 유리수는 정수로 계속 나눌 수 있지만 정수나 유한 아벨군은 그렇지 않습니다. (3)은 정역이 체가 아닌 한 유한생성인 것은 영가군뿐이라고 말합니다. 그래서 $\mathbb{Q}/\mathbb{Z}$처럼 유한생성이 아닌 가군을 다루게 됩니다.

$\mathbb{Q}/\mathbb{Z}$는 아벨군의 원소를 구별하는 데 쓰입니다. $0$이 아닌 $x$가 생성한 부분군에서 $x$를 $0$이 아닌 값으로 보내는 준동형을 만들고 전체로 넓히면 됩니다. 유한 아벨군에서는 이런 준동형의 개수가 군의 원소의 개수와 같습니다.

(5)는 덧붙일 원소가 끝없이 많아도 한 줄로 늘어놓여 있으면 확장을 이어 갈 수 있다는 것입니다. 걸음마다 값을 하나 정해야 하는데, 되는 값 가운데 어느 것을 쓸지 $\gamma$라는 규칙으로 미리 정해 둡니다. 그러면 다음 걸음이 앞 걸음에서 하나로 정해지므로 재귀 정리를 쓸 수 있습니다.

## 증명

:::idea
$dD$에서 나가는 준동형을 넓히는 것과 $d$로 나누는 것이 같은 일이다. (5)에서는 덧붙일 때마다 $rm_{k+1} \in N_k$인 정수 $r$ 전체가 $d\mathbb{Z}$ 꼴이라는 것을 쓴다.
:::

:::hint
(3)에서 가역원이 아닌 $d \ne 0$에 대하여 $dE = E$이다. 아이디얼 $dD$에 나카야마 보조정리를 쓰면 무엇이 나오는가?
:::

:::hint
(4)의 (ii)에서 $0$이 아닌 $x \in G$를 잡고, $\mathbb{Z}x$와 $G/\mathbb{Z}x$에서의 개수를 곱해 보라.
:::

:::hint
(6)에서 $bq + ap$를 $b/p$의 류로 보내는 함수를 생각하라. 넓혀졌다면 $q$의 값과 $p$의 값은 각각 무엇의 배수인가?
:::

:::proof
**1의 증명.** $E$가 바에르 조건을 만족하고 $d \in D$가 $0$이 아니며 $y \in E$라 하자. $dr = dr'$이면 $r = r'$이므로 $dr$를 $ry$로 보내는 함수 $f : dD \to E$가 있고, $f$는 $D$-준동형이다. 바에르 조건과 준동형의 확장의 (1)에 의해 모든 $a \in dD$에서 $f(a) = ay'$인 $y' \in E$가 있다. $a = d$로 두면 $dy' = y$이다.

$D$가 주 아이디얼 정역이고 $E$가 나눌 수 있는 가군이라 하자. $I$가 $D$의 아이디얼이고 $f : I \to E$가 $D$-준동형이면 $I = dD$인 $d \in D$가 있다. $d = 0$이면 $e = 0$으로 두고, $d \ne 0$이면 $de = f(d)$인 $e \in E$를 잡는다. 모든 $r \in D$에서 $f(dr) = rf(d) = dre$이므로 같은 항목의 (1)에 의해 확장이 있다.

**2의 증명.** (i) $E$가 나눌 수 있고 $L$이 그 부분가군이라 하자. $d \ne 0$이고 $dy' = y$이면 $d(y' + L) = y + L$이다. 직합에서 $dy' = y$인 것은 정확히 모든 성분에서 $dy'_k = y_k$일 때이므로 둘째 문장이 성립한다.

(ii) $I$가 $D$의 아이디얼이고 $f : I \to F$가 $D$-준동형이라 하자. $I = \{0\}$이면 $e = 0$으로 둔다. $0$이 아닌 $a \in I$가 있으면 $e = \iota(a)^{-1}f(a)$로 두자. $b \in I$이면
$$
\begin{aligned}
\iota(a)f(b) &= f(ab) = \iota(b)f(a) \\
&= \iota(a)\iota(b)e
\end{aligned}
$$
이고 $\iota(a) \ne 0$이므로 $f(b) = \iota(b)e$이다. 바에르 조건과 준동형의 확장의 (1)에 의해 $F$는 바에르 조건을 만족한다. 나머지는 (1)과 (i)이다.

(iii) $q \in \mathbb{Q}$이고 $d$가 $0$이 아닌 정수이면 $d(q/d) = q$이므로 $\mathbb{Q}$는 나눌 수 있는 $\mathbb{Z}$-가군이다. (i)에 의해 $\mathbb{Q}/\mathbb{Z}$도 그렇다. $\mathbb{Z}$는 주 아이디얼 정역이므로 (1)을 쓴다.

**3의 증명.** $D$가 체가 아니므로 $0$이 아니고 [[field|가역원]]이 아닌 $d \in D$가 있다. $I = dD$로 두면 $E$의 모든 원소가 $dy'$ 꼴이므로 $IE = E$이다($IE$는 [[monic-relation-of-an-endomorphism|자기준동형의 모닉 관계식]]의 것이다). [[nakayama-lemma|나카야마 보조정리]]의 (1)에 의해 모든 $x \in E$에서 $(1 - a)x = 0$인 $a \in dD$가 있다. $1 - a = 0$이면 $1 \in dD$가 되어 $d$가 가역원이므로 $1 - a \ne 0$이다. $y \in E$이면 $(1 - a)y' = y$인 $y' \in E$가 있고, $y = (1 - a)y' = 0$이다. $\mathbb{Z}$는 체가 아니고, $\mathbb{Z}$와 유한 아벨군은 유한생성 $\mathbb{Z}$-가군이다.

**4의 증명.** (i) $x \in M$이 $0$이 아니라 하자. [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 (1)과 [[ideal|아이디얼]]의 (7)에 의해 $\{r \in \mathbb{Z} : rx = 0\} = k\mathbb{Z}$인 정수 $k \ge 0$이 있고, $x \ne 0$이므로 $k \ne 1$이다. $k = 0$이면 $q = 1/2$, $k \ge 2$이면 $q = 1/k$로 두자. $rx = r'x$이면 $r - r' \in k\mathbb{Z}$이고, 어느 경우에나 $(r - r')q \in \mathbb{Z}$이다. 따라서 $rx$를 $\overline{rq}$로 보내는 함수 $\mathbb{Z}x \to \mathbb{Q}/\mathbb{Z}$가 있고, 이것은 $\mathbb{Z}$-준동형이며 $x$에서의 값은 $\overline{q} \ne 0$이다. (2)의 (iii)과 바에르 조건과 준동형의 확장의 (4)에 의해 이것은 $M$으로의 확장 $f$를 갖는다.

(ii) $k$가 자연수일 때 $T_k = \{y \in \mathbb{Q}/\mathbb{Z} : ky = 0\}$으로 두자. $k\overline{q} = 0$인 것은 정확히 $kq$가 정수일 때이므로 $T_k$의 원소는 $\overline{j/k}$($j \in \mathbb{Z}$)이다. $\overline{j/k} = \overline{j'/k}$인 것은 정확히 $k \mid j - j'$일 때이므로 [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 $T_k$의 원소는 정확히 $k$개이다.

$H(G) = \operatorname{ModHom}_{\mathbb{Z}}(G, \mathbb{Q}/\mathbb{Z})$로 쓰고, $|G|$에 관한 귀납으로 보인다. $|G| = 1$이면 준동형은 영 준동형 하나이다. $|G| \ge 2$라 하고 원소의 개수가 더 적은 유한 아벨군에서 성립한다고 하자. $0$이 아닌 $x \in G$를 잡고 $k = |\mathbb{Z}x|$라 하자. [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $|G| = k\,|G/\mathbb{Z}x|$이고 $k \ge 2$이다. $\{r \in \mathbb{Z} : rx = 0\} = j\mathbb{Z}$인 정수 $j \ge 0$을 잡으면 순환 가군과 소멸 아이디얼의 (3)에 의해 $\mathbb{Z}x \cong \mathbb{Z}/j\mathbb{Z}$이다. $\mathbb{Z}x$가 유한집합이므로 $j \ne 0$이고, 원소의 개수를 견주면 $j = k$이다. 준동형의 가군의 (2)의 (ii)와 (5)의 (i)에 의해 $|H(\mathbb{Z}x)| = |T_k| = k$이다. 귀납 가정에 의해 $|H(G/\mathbb{Z}x)| = |G|/k$이다.

$h = |G|$라 하면 [[order-divides-group-order|원소의 위수와 군의 위수]]의 (2)에 의해 모든 $g \in G$에서 $hg = 0$이므로, $f \in H(G)$이면 $hf(g) = f(hg) = 0$이다. 따라서 $f$의 값은 모두 유한집합 $T_h$에 속하고, [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $H(G)$는 유한집합이다. (2)의 (iii)과 바에르 조건과 준동형의 확장의 (5)를 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 (4)의 (i)의 짧은 완전열 $0 \to \mathbb{Z}x \to G \to G/\mathbb{Z}x \to 0$에 쓰면
$$
\begin{aligned}
0 &\to H(G/\mathbb{Z}x) \to H(G) \\
&\to H(\mathbb{Z}x) \to 0
\end{aligned}
$$
은 짧은 완전열이다. 같은 항목의 (3)에 의해 $H(G)$는 $H(G/\mathbb{Z}x)$와 동형인 부분가군을 갖고 그 몫이 $H(\mathbb{Z}x)$와 동형이므로, 라그랑주 정리의 (1)에 의해 $|H(G)| = k \cdot |G|/k = |G|$이다.

**5의 증명.** (i) $f : N \to E$가 $\mathbb{Z}$-준동형이라 하자. $k \ge 0$이고 $h : N_k \to E$가 $\mathbb{Z}$-준동형일 때, $h$의 $N_{k+1}$로의 확장 $h^+$를 다음 규칙으로 정한다. $N_{k+1} = N_k + \mathbb{Z}m_{k+1}$이다. $\{r \in \mathbb{Z} : rm_{k+1} \in N_k\}$는 바에르 조건과 준동형의 확장의 (2)에 의해 $\mathbb{Z}$의 아이디얼이므로, 아이디얼의 (7)에 의해 이것이 $d\mathbb{Z}$인 정수 $d \ge 0$이 정확히 하나 있다.
$$
e = \begin{cases}
0 & (d = 0), \\
\gamma(d,\ h(dm_{k+1})) & (d \ge 1)
\end{cases}
$$
로 두자. $r \in d\mathbb{Z}$이면 $h(rm_{k+1}) = re$이다. $d = 0$이면 $r = 0$이므로 양변이 $0$이고, $d \ge 1$이면 $r = dc$인 정수 $c$에 대하여
$$
\begin{aligned}
h(rm_{k+1}) &= c\,h(dm_{k+1}) \\
&= c\,de = re
\end{aligned}
$$
이기 때문이다. 따라서 바에르 조건과 준동형의 확장의 (2)에 의해 $m_{k+1}$에서의 값이 $e$인 $h$의 확장이 정확히 하나 있다. 이것을 $h^+$라 한다.

$X$를 $k \ge 0$인 정수 $k$와 $\mathbb{Z}$-준동형 $h : N_k \to E$의 순서쌍 $(k, h)$ 전체의 집합이라 하자. $(k, h)$에서 $(k + 1, h^+)$는 하나로 정해지므로, [[recursion-theorem|재귀 정리]]에 의해 $x(1) = (0, f)$이고 $x(n) = (k, h)$이면 $x(n+1) = (k + 1, h^+)$인 함수 $x : \mathbb{N} \to X$가 있다. 귀납으로 $x(n)$의 첫째 성분은 $n - 1$이다. $x(k + 1) = (k, f_k)$로 쓰면 $f_0 = f$이고 $f_{k+1}$은 $f_k$의 확장이다. 따라서 $j \le k$이면 $f_k$는 $f_j$의 확장이다.

$x \in M$이면 $x \in N_k$인 $k \ge 0$ 가운데 가장 작은 것이 [[well-ordering-principle|정렬 원리]]에 의해 있다. 그 $k$로 $g(x) = f_k(x)$로 정한다. 그러면 $x \in N_l$인 모든 $l$에서 $g(x) = f_l(x)$이다. $x, x' \in M$이고 $r \in \mathbb{Z}$이면 $x$와 $x'$이 둘 다 속하는 $N_l$이 있고
$$
\begin{aligned}
g(rx + x') &= f_l(rx + x') \\
&= r\,g(x) + g(x')
\end{aligned}
$$
이므로 $g$는 $\mathbb{Z}$-준동형이다. $x \in N = N_0$이면 $g(x) = f(x)$이다.

(ii) $\mathbb{Q}$에서는 $d(y/d) = y$이다. $y \in \mathbb{Q}/\mathbb{Z}$이면 유리수체의 (2)의 (ii)에 의해 $y = \overline{a/b}$, $b \ge 1$인 정수 $a$, $b$가 있고, [[division-theorem|나눗셈 정리]]에 의해 $a = bc + r$, $0 \le r < b$인 정수 $c$, $r$가 있으므로 $y = \overline{r/b}$이고 $0 \le r/b < 1$이다. $\overline{q} = \overline{q'}$이고 $0 \le q, q' < 1$이면 $q - q'$은 $-1$보다 크고 $1$보다 작은 정수이므로 $q = q'$이다. 따라서 $q$가 하나로 정해지고 $d\,\overline{q/d} = \overline{q} = y$이다.

**6의 증명.** (2)의 (ii)에 의해 $F/\iota(D)$는 나눌 수 있는 가군이다. $z \in F$의 류를 $\overline{z}$로 쓰자. $I = pD + qD$이고 $u = \iota(p)^{-1}$이라 하자. $a, a', b, b' \in D$이고 $bq + ap = b'q + a'p$이면 $q(b - b') = p(a' - a)$이므로 $p \mid q(b - b')$이고, 가정에 의해 $p \mid b - b'$이다. 그러면 $\iota(b - b')u \in \iota(D)$이다. 따라서 $bq + ap$를 $\overline{\iota(b)u}$로 보내는 함수 $f : I \to F/\iota(D)$가 있고, $f$는 $D$-준동형이다. $f(q) = \overline{u}$이고 $f(p) = 0$이다.

$f$의 $D$로의 확장이 있다고 하자. 바에르 조건과 준동형의 확장의 (1)에 의해 $f(q) = q\overline{z}$이고 $f(p) = p\overline{z}$인 $z \in F$가 있다. 곧 $\iota(p)z = \iota(s)$이고 $\iota(q)z - u = \iota(t)$인 $s, t \in D$가 있다. 둘째 등식에 $\iota(p)$를 곱하면
$$
\begin{aligned}
\iota(pt) &= \iota(q)\iota(p)z - 1 \\
&= \iota(qs - 1)
\end{aligned}
$$
이고 $\iota$가 단사이므로 $1 = qs - pt \in I$이다. 이것은 $I \ne D$에 어긋난다. $D = \mathbb{Z}[X]$, $p = 2$, $q = X$가 가정을 만족한다는 것은 [[projective-ideals|정역의 사영 아이디얼과 가역 아이디얼]]의 (6)의 증명에서 보였다.
:::

## 예시와 반례

:::example[$\mathbb{Z}$에서 $\mathbb{Q}$로 넓히기]
$N = \mathbb{Z}$, $M = \mathbb{Q}$이고 $f : \mathbb{Z} \to \mathbb{Q}/\mathbb{Z}$가 $f(1) = \overline{1/2}$인 준동형이라 합시다. $m_k = 1/k!$로 두면([[factorial|계승]]) $N_k$는 $1/k!$의 정수배 전체입니다. 분모가 $b$인 유리수는 $b \mid b!$이므로 $N_b$에 속하고, (5)를 쓸 수 있습니다.

$r/(k+1)!$이 $N_k$에 속하는 것은 정확히 $k + 1 \mid r$일 때이므로 $d = k + 1$이고 $dm_{k+1} = 1/k!$입니다. $m_1 = 1$의 값은 $\overline{1/2}$이고, 다음 값은 차례로 $\overline{1/4}$, $\overline{1/12}$, $\overline{1/48}$입니다. 일반적으로 $1/k!$의 값은 $\overline{1/(2 \cdot k!)}$이므로 넓힌 준동형은 $x$를 $\overline{x/2}$로 보냅니다.
:::

:::example[$\mathbb{Z}_6$에서 $\mathbb{Q}/\mathbb{Z}$로의 준동형]
$f : \mathbb{Z}_6 \to \mathbb{Q}/\mathbb{Z}$는 $f([1])$로 정해지고, 그 값은 $6$을 곱하면 $0$이 되는 원소입니다. 그런 원소는 $\overline{0}, \overline{1/6}, \overline{1/3}, \overline{1/2}, \overline{2/3}, \overline{5/6}$의 여섯이고 준동형도 여섯 개입니다. $f([1]) = \overline{1/6}$인 $f$는 단사이므로 이 하나로 $\mathbb{Z}_6$의 $0$이 아닌 원소가 모두 $0$이 아닌 값으로 갑니다.
:::

:::counterexample[나눌 수 있지만 바에르 조건을 만족하지 않는 가군]
$D = \mathbb{Z}[X]$에서 $F/\iota(D)$는 나눌 수 있는 가군입니다. (6)의 준동형은 $X$를 $1/2$의 류로, $2$를 $0$으로 보냅니다. $D$ 전체로 넓히려면 $2z$가 $D$에 들고 $Xz$와 $1/2$의 차이도 $D$에 드는 $z$가 있어야 합니다. $z = s/2$로 적으면 $Xs - 1$의 계수가 모두 짝수여야 하는데 상수항이 $-1$이므로 안 됩니다. 원소 하나씩은 늘 나눌 수 있지만, $2$와 $X$에 대한 두 요구를 한 원소로 함께 채우지 못합니다.
:::

## 확인 질문

:::check[$\mathbb{Q}$의 부분가군인 $\mathbb{Z}$는 나눌 수 있는 가군일까요? 나눌 수 있는 가군의 부분가군은 어떨까요?]
$2y' = 1$인 정수 $y'$이 없으므로 $\mathbb{Z}$는 나눌 수 있는 가군이 아닙니다. $\mathbb{Q}$는 나눌 수 있는 가군이므로, 몫가군과 달리 부분가군에는 이 성질이 물려지지 않을 수 있습니다.
:::

:::check[$D$가 체이면 어떤 $D$-가군이 나눌 수 있는 가군일까요? (3)과 어긋나지 않을까요?]
모든 $D$-가군입니다. $d \ne 0$이면 $d(d^{-1}y) = y$이기 때문입니다. (3)은 $D$가 체가 아니라고 가정하므로 어긋나지 않습니다. (3)의 증명에서 가역원이 아닌 $d \ne 0$을 잡는 곳에 그 가정을 씁니다.
:::
