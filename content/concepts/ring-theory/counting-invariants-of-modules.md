---
title: 가군의 셈 불변량
title_en: Counting Invariants of Modules
aliases: [셈 불변량, 가군의 셈 불변량, 떼어 내기, counting invariants of modules, counting invariant, splitting off a prime power]
kind: theorem
field: ring-theory
msc: ["13C05", "13F10"]
level: undergrad
summary: 유클리드 정역 D 의 기약원 p 와 자연수 k 에 대하여, 유한생성 D-가군 M 의 몫 p^{k−1}M/p^kM 은 체 D/pD 위의 유한차원 벡터공간이고, 그 차원 β_{p,k}(M) 은 동형에서 바뀌지 않고 직합에서 더해진다. D 에서는 1 이고, 영이 아닌 d 에 대한 D/dD 에서는 p^k 가 d 를 나눌 때 1, 아닐 때 0 이다. 그래서 β_{p,k} 는 구조 정리의 꼴에서 D 의 개수와 p^k 가 나누는 d_i 의 개수의 합을 센다. 영이 아닌 d 는 d = p^e d′, p ∤ d′ 으로 하나뿐인 꼴로 떼어 낼 수 있다는 것도 함께 진술한다.
requires: [set, subset, finite-set, number-of-elements-is-unique, adding-or-removing-an-element, disjoint-union-count, mathematical-induction, well-ordering-principle, function, injective-surjective-bijective, ring, integral-domain, field, ideal, quotient-ring, maximal-and-prime-ideals, product-of-ideals, comaximal-ideals, finite-products-in-a-commutative-ring, polynomial-ring, divisibility-in-integral-domains, principal-ideal-domain, euclidean-domain, euclidean-domain-is-a-pid, euclidean-domain-is-a-ufd, module, modules-vector-spaces-and-abelian-groups, submodule, sum-and-intersection-of-submodules, generated-submodule, restriction-of-scalars, module-homomorphism, kernel-and-image-of-module-homomorphism, module-homomorphism-examples, quotient-module, first-isomorphism-theorem-for-modules, direct-sum-of-modules, free-module, rank-of-free-module-over-a-domain, vector-space-over-a-field, dimension-over-a-field, finitely-generated-module-is-quotient-of-free, torsion-submodule, structure-theorem-invariant-factor-form]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Finitely Generated Modules over PIDs 장, Classifications 절의 Invariant Factors 소절: 'Classification of Finitely Generated Modules over a PID using Invariant Factors'(thm-ftfgmopidiff), source/main.ptx:17383–17414. Group Products 장, Finitely Generated Abelian Groups 절: 예 'Abelian Groups of Order 75', 9885–9915"
    checked: original
    note: "출처의 분류 정리는 r, k 와 d_i 가 M 으로 정해진다고 진술하는데(17392), 증명은 한 제시 행렬 A 에서 정해진다고만 말한다(17400). 이 항목의 β_{p,k} 는 그 빈틈을 메우려고 이 사이트가 둔 불변량이고, 유일성의 증명은 '가군의 불변 인자의 유일성' 항목에 있다. 출처 main.ptx 에서 'pM', 'p\\^{k', 'M/p', 'R/(p)', 'p\\^k M' 를 찾으면 0건이고, 'uniquely determined' 는 구조 정리 쪽에서 17392, 17400 과 기본 인자 꼴의 17507 의 주장으로 나오며, 'vector space over' 는 17665, 17754, 18530, 21519, 25414, 28431, 29970 에 나오고 이 셈과 관계가 없다. 같은 길의 셈을 유한 아벨군에 대해 한 것이 이 사이트의 '유한 아벨군의 셈 불변량' 항목이다. 반례 '원소의 개수가 같은 ℤ/4ℤ와 ℤ/2ℤ ⊕ ℤ/2ℤ는 β₂,₁로 갈린다' 는 출처의 예 'Abelian Groups of Order 75'(9885–9915)가 원소의 개수가 같은 ℤ/25 × ℤ/3 과 ℤ/5 × ℤ/5 × ℤ/3 을 위수 25 인 원소가 있는지로 가르는 것(9903–9910)과 같은 발상(원소의 개수가 같은 두 군을 p 의 거듭제곱에 관한 다른 값으로 가른다)이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$D$가 [[euclidean-domain|유클리드 정역]]이고 $\nu$가 $D$의 유클리드 함수라 하자. $D$-가군과 영가군은 [[module|가군]]의 것, 유한생성 가군은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이다. $r \in D$와 부분가군 $N$에 대한 부분가군 $rN$과 $r^jN$은 [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 (3)의 것이고, $D$의 원소의 $0$ 이상인 정수 지수의 거듭제곱 $p^j$($p^0 = 1$)는 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 것이다. 몫가군은 [[quotient-module|몫가군]]의 것, 동형사상과 $\cong$은 [[module-homomorphism|가군 준동형]]의 것이다. 나누어떨어짐 $a \mid b$는 [[polynomial-ring|다항식환]]의 (6)의 것이고, $a \nmid b$는 $a \mid b$가 아님을 뜻한다. 연관원과 기약원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이다. 직합 $\bigoplus$과 $M \oplus M'$은 [[direct-sum-of-modules|가군의 유한 직합]]의 것이고, $\mathcal{Z}(d; r)$은 [[structure-theorem-invariant-factor-form|유한생성 가군의 구조 정리(불변 인자 꼴)]]의 것이다. 차원 $\dim$은 [[dimension-over-a-field|체 위의 차원]]의 것이고, 유한집합의 원소의 개수 $|\cdot|$는 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 것이다. 아래에서 $p$는 $D$의 기약원이고 $k$는 자연수이다.

1. (떼어 내기) $d \in D$이고 $d \ne 0$이라 하자.
   - (i) $0$ 이상인 정수 $e$와 $d' \in D$로서 $d = p^e d'$이고 $p \nmid d'$인 것이 정확히 하나 있다. 이 $e$는 $e \le \nu(d) - \nu(1)$을 만족한다.
   - (ii) $0$ 이상인 정수 $j$에 대하여 $p^j \mid d$인 것은 정확히 $j \le e$일 때이다.
   - (iii) $c \in D$이고 $p \nmid c$이면, $0$ 이상인 모든 정수 $j$에서 $p^jD + cD = D$이다. 곧 $p^ju + cv = 1$인 $u, v \in D$가 있다.
2. (몫의 벡터공간 구조) $M$이 $D$-가군이라 하자. $pD$는 $D$의 [[maximal-and-prime-ideals|극대 아이디얼]]이고 몫환 $D/pD$는 체이다. $p^kM \subseteq p^{k-1}M$이고, 몫가군 $V = p^{k-1}M/p^kM$에서 모든 $a \in pD$와 $v \in V$에 대하여 $av = 0$이다. 그래서 [[restriction-of-scalars|스칼라의 제한]]의 (4)의 (ii)에 의해, 모든 $c \in D$와 $v \in V$에서 $(c + pD)v = cv$인 $D/pD$-가군 구조가 $V$ 위에 정확히 하나 있고, 이것으로 $V$는 체 $D/pD$ 위의 벡터공간이다. $M$이 유한생성 가군이면 $V$는 $D/pD$ 위에서 유한차원이다. 이때
   $$
   \begin{aligned}
   &\beta_{p,k}(M) \\
   &\quad = \dim_{D/pD} \bigl(p^{k-1}M/p^kM\bigr)
   \end{aligned}
   $$
   로 쓰고 $M$의 **$(p, k)$ 셈 불변량**이라 한다.
3. (동형 불변) $M$, $M'$이 유한생성 $D$-가군이고 $M \cong M'$이면 $\beta_{p,k}(M) = \beta_{p,k}(M')$이다.
4. (직합) $M$, $M'$이 유한생성 $D$-가군이면 $\beta_{p,k}(M \oplus M') = \beta_{p,k}(M) + \beta_{p,k}(M')$이다. 영가군 $M$에서는 $\beta_{p,k}(M) = 0$이다.
5. ($D$) [[module|가군]]의 (3)의 (i)로 본 $D$-가군 $D$에서 $\beta_{p,k}(D) = 1$이다.
6. (순환 가군 $D/dD$) $d \in D$이고 $d \ne 0$이면, $\beta_{p,k}(D/dD)$는 $p^k \mid d$일 때 $1$이고 $p^k \nmid d$일 때 $0$이다. 특히 $d$가 가역원이면 $\beta_{p,k}(D/dD) = 0$이다.
7. (구조 정리의 꼴) $s$, $r$가 $0$ 이상인 정수이고 $d_1, \dots, d_s$가 모두 $0$이 아닌 $D$의 원소의 열이면
   $$
   \begin{aligned}
   &\beta_{p,k}\bigl(\mathcal{Z}(d; r)\bigr) = r + {} \\
   &\quad \bigl|\{i \in \{1, \dots, s\} : p^k \mid d_i\}\bigr|
   \end{aligned}
   $$
   이다. 특히 $r \ge 0$이면 $\beta_{p,k}(D^r) = r$이고, 자유 계수가 $r$인 자유 $D$-가군 $M$에서 $\beta_{p,k}(M) = r$이다.
8. (연관원) $p'$이 $p$와 연관원이면 $p'$도 기약원이고, 모든 $D$-가군 $M$과 $0$ 이상인 정수 $j$에서 $p'^jM = p^jM$, $p'D = pD$이며, 유한생성 $D$-가군 $M$에서 $\beta_{p',k}(M) = \beta_{p,k}(M)$이다.
:::

:::english
Let $D$ be a Euclidean domain with Euclidean function $\nu$. $D$-modules and the zero module are as in the entry on modules, and finitely generated modules as in the entry on generated submodules. For $r \in D$ and a submodule $N$, the submodules $rN$ and $r^jN$ are those of (3) of the entry on sums and intersections of submodules, and powers $p^j$ with integer exponent $\ge 0$ ($p^0 = 1$) of elements of $D$ are those of the entry on finite products in a commutative ring. Quotient modules are those of the entry on quotient modules, and isomorphisms and $\cong$ those of the entry on module homomorphisms. Divisibility $a \mid b$ is that of (6) of the entry on polynomial rings, and $a \nmid b$ means that $a \mid b$ fails. Associates and irreducible elements are those of the entry on divisibility in integral domains. Direct sums $\bigoplus$ and $M \oplus M'$ are those of the entry on finite direct sums of modules, and $\mathcal{Z}(d; r)$ is that of the entry on the structure theorem (invariant factor form). Dimension $\dim$ is that of the entry on dimension over a field, and the number of elements $|\cdot|$ of a finite set is that of the entry on the uniqueness of the number of elements. Below, $p$ is an irreducible element of $D$ and $k$ is a natural number.

1. (Splitting off) Let $d \in D$ with $d \ne 0$.
   - (i) There are exactly one integer $e \ge 0$ and one $d' \in D$ with $d = p^e d'$ and $p \nmid d'$. This $e$ satisfies $e \le \nu(d) - \nu(1)$.
   - (ii) For an integer $j \ge 0$, $p^j \mid d$ precisely when $j \le e$.
   - (iii) If $c \in D$ and $p \nmid c$, then $p^jD + cD = D$ for every integer $j \ge 0$; that is, there are $u, v \in D$ with $p^ju + cv = 1$.
2. (Vector space structure on the quotient) Let $M$ be a $D$-module. $pD$ is a maximal ideal of $D$ and the quotient ring $D/pD$ is a field. We have $p^kM \subseteq p^{k-1}M$, and in the quotient module $V = p^{k-1}M/p^kM$, $av = 0$ for all $a \in pD$ and $v \in V$. Hence, by (4)(ii) of the entry on restriction of scalars, there is exactly one $D/pD$-module structure on $V$ with $(c + pD)v = cv$ for all $c \in D$ and $v \in V$, and with it $V$ is a vector space over the field $D/pD$. If $M$ is finitely generated, $V$ is finite-dimensional over $D/pD$. We then write
   $$
   \begin{aligned}
   &\beta_{p,k}(M) \\
   &\quad = \dim_{D/pD} \bigl(p^{k-1}M/p^kM\bigr)
   \end{aligned}
   $$
   and call it the **$(p, k)$ counting invariant** of $M$.
3. (Isomorphism invariance) If $M$, $M'$ are finitely generated $D$-modules and $M \cong M'$, then $\beta_{p,k}(M) = \beta_{p,k}(M')$.
4. (Direct sums) If $M$, $M'$ are finitely generated $D$-modules, then $\beta_{p,k}(M \oplus M') = \beta_{p,k}(M) + \beta_{p,k}(M')$. For the zero module $M$, $\beta_{p,k}(M) = 0$.
5. ($D$) For the $D$-module $D$ of (3)(i) of the entry on modules, $\beta_{p,k}(D) = 1$.
6. (The cyclic module $D/dD$) If $d \in D$ and $d \ne 0$, then $\beta_{p,k}(D/dD)$ is $1$ if $p^k \mid d$ and $0$ if $p^k \nmid d$. In particular, if $d$ is a unit, $\beta_{p,k}(D/dD) = 0$.
7. (The structure-theorem form) If $s$, $r$ are integers $\ge 0$ and $d_1, \dots, d_s$ is a sequence of nonzero elements of $D$, then
   $$
   \begin{aligned}
   &\beta_{p,k}\bigl(\mathcal{Z}(d; r)\bigr) = r + {} \\
   &\quad \bigl|\{i \in \{1, \dots, s\} : p^k \mid d_i\}\bigr|.
   \end{aligned}
   $$
   In particular $\beta_{p,k}(D^r) = r$ for $r \ge 0$, and $\beta_{p,k}(M) = r$ for a free $D$-module $M$ of rank $r$.
8. (Associates) If $p'$ is an associate of $p$, then $p'$ is irreducible, $p'^jM = p^jM$ for every $D$-module $M$ and integer $j \ge 0$, $p'D = pD$, and $\beta_{p',k}(M) = \beta_{p,k}(M)$ for every finitely generated $D$-module $M$.
:::

## 직관

정수 위에서 $\mathbb{Z}/4\mathbb{Z}$와 $\mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z}$는 원소의 개수가 같지만 동형이 아닙니다. 둘을 가르는 방법 하나는 $2$배를 해 보는 것입니다. $\mathbb{Z}/4\mathbb{Z}$를 $2$배 하면 원소 두 개짜리가 남고, 다시 $2$배 하면 $0$만 남습니다. $\mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z}$는 한 번 $2$배 하면 바로 $0$입니다. 이 항목은 $p$배를 거듭할 때마다 가군이 얼마나 줄어드는지를 단계마다 셉니다. $p^{k-1}M$에서 $p^kM$으로 줄어들 때 사라지는 부분 $p^{k-1}M/p^kM$은 $p$배가 $0$이 되는 가군이라 체 $D/pD$ 위의 벡터공간이 되고, 그 차원을 셀 수 있습니다.

셈은 직합에서 더해지므로 성분 하나씩 보면 됩니다. $D$는 $p$배를 몇 번 해도 줄어드는 몫이 늘 한 차원입니다. $D/dD$는 $d$ 안에 $p$가 들어 있는 횟수 $e$만큼만 한 차원씩 줄어들고, 그다음부터는 $p$배가 전단사라 더 줄어들지 않습니다. 그래서 $\beta_{p,k}$는 "$D$의 개수와 $p^k$가 나누는 $d_i$의 개수의 합"이 되고, 이 수는 가군만으로 정해지므로 구조 정리의 분해를 어떻게 잡든 같습니다.

## 증명

:::proof
아래에서 거듭제곱과 곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 지수 법칙($p^ip^j = p^{i+j}$)으로 계산하고, [[integral-domain|정역]]의 소거 법칙($a \ne 0$이고 $ab = ac$이면 $b = c$)을 쓴다. $p \ne 0$이므로 $p^j \ne 0$이다.

**(1)의 증명.** (i) $E = \{j \in \mathbb{Z} : j \ge 0,\ p^j \mid d\}$로 두자. $p^0 = 1 \mid d$이므로 $0 \in E$이다. $j \in E$이면 $d = p^jc$인 $c \ne 0$이 있고, [[euclidean-domain-is-a-ufd|유클리드 정역은 유일 인수분해 정역이다]]의 (3)을 모든 항이 $p$인 길이 $j$인 기약원의 열에 쓰면 $\nu(1) + j \le \nu(p^j)$이며, 유클리드 함수의 조건 (i)에 의해 $\nu(p^j) \le \nu(p^jc) = \nu(d)$이다. 그래서 $E$는 위로 $\nu(d) - \nu(1)$에 유계이고, [[well-ordering-principle|정렬 원리]]의 (4)에 의해 최대 원소 $e$가 있다. $d = p^ed'$인 $d'$을 잡자. $p \mid d'$이면 $d = p^{e+1}c'$인 $c'$이 있어 $e + 1 \in E$가 되므로 $p \nmid d'$이다.

유일성: $d = p^{e'}d''$이고 $p \nmid d''$이라 하자. $e' \in E$이므로 $e' \le e$이다. $e' < e$이면 $p^{e'}d'' = p^{e'}p^{e-e'}d'$에서 소거로 $d'' = p^{e-e'}d'$이 되어 $p \mid d''$이므로 어긋난다. 그래서 $e' = e$이고, 소거로 $d'' = d'$이다.

(ii) $j \le e$이면 $d = p^j(p^{e-j}d')$이므로 $p^j \mid d$이다. 거꾸로 $p^j \mid d$이면 $j \in E$이므로 $j \le e$이다.

(iii) [[euclidean-domain-is-a-pid|유클리드 정역은 주 아이디얼 정역이다]]의 (3)과 [[principal-ideal-domain|주 아이디얼 정역]]의 (5)에 의해 $pD$는 극대 아이디얼이다. [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (1)에 의해 $c \notin pD$이므로 $pD \subseteq pD + cD$이고 $pD + cD \ne pD$이다. 극대 아이디얼의 정의에 의해 $pD + cD = D$, 곧 $pD$와 $cD$는 [[comaximal-ideals|서로소인 아이디얼]]이다. $j$에 대한 수학적 귀납법으로 $p^jD$와 $cD$가 서로소임을 보이자. $j = 0$이면 $p^0D = D$이므로 서로소이다. $p^jD$와 $cD$가 서로소이면, 서로소인 아이디얼의 (3)에 의해 $cD$는 $(p^jD)(pD)$와 서로소이고, [[product-of-ideals|아이디얼의 곱]]의 (3)에 의해 $(p^jD)(pD) = p^{j+1}D$이다. 서로소인 아이디얼의 (1)의 (iii)에 의해 $p^ju + cv = 1$인 $u$, $v$가 있다.

**(2)의 증명.** 앞 문단처럼 $pD$는 극대 아이디얼이고, [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 (2)에 의해 $D/pD$는 체이다. 부분가군의 합과 교집합의 (3)의 (iii)에 의해 $p^kM \subseteq p^{k-1}M$이고, 같은 (3)의 (ii)에 의해 $p(p^{k-1}M) = p^kM$이다. $a = pb \in pD$이고 $v = x + p^kM$($x \in p^{k-1}M$)이면 $av = b(px) + p^kM$이고 $px \in p^kM$이므로 $av = 0$이다([[quotient-module|몫가군]]의 (2)). $pD$는 진아이디얼이므로 스칼라의 제한의 (4)의 (ii)를 쓸 수 있다. [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)에 의해 $D/pD$-가군 $V$는 $D/pD$ 위의 벡터공간이다.

$M$이 유한생성이라 하자. [[module-homomorphism-examples|가군 준동형의 예]]의 (1)에 의해 $p^{k-1}M$은 $p^{k-1}$을 곱하는 사상 $M \to M$의 상이므로, [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (4)에 의해 $p^{k-1}M$은 유한생성 가군이다. 몫가군의 (4)의 (i)에 의해 $V$는 유한생성 $D$-가군이다. 스칼라의 제한의 (4)의 (iii)에 의해 $V$는 유한생성 $D/pD$-가군이고, [[free-module|자유 가군과 기저의 보편 성질]]의 (6)에 의해 $D/pD$ 위에서 유한차원이다.

아래에서 다음 사실을 쓴다. $V$, $V'$이 유한생성이고 위처럼 $pD$에 죽는 $D$-가군이고 $f : V \to V'$이 $D$-준동형이면, 모든 $c \in D$에서 $f((c + pD)v) = f(cv) = cf(v) = (c + pD)f(v)$이므로 $f$는 $D/pD$-준동형이다. 특히 $D$-동형사상은 $D/pD$-동형사상이고, [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 (4)의 (ii), (iv)에 의해 두 공간의 차원이 같다. 이 사실을 아래에서 **차원 비교**라 부른다.

**(3)의 증명.** $\varphi : M \to M'$이 동형사상이라 하자. 모든 $x \in M$에서 $\varphi(p^jx) = p^j\varphi(x)$이고 $\varphi$는 전사이므로 $\varphi(p^jM) = p^jM'$이다. 그래서 $\varphi$를 $p^{k-1}M$에 제한한 것은 동형사상 $p^{k-1}M \to p^{k-1}M'$이고(핵과 상의 (6)의 (ii)), 그것에 표준 사상 $p^{k-1}M' \to p^{k-1}M'/p^kM'$을 합성한 전사 준동형의 핵은 $\{x \in p^{k-1}M : \varphi(x) \in p^kM'\} = p^kM$이다. [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (3)에 의해 $p^{k-1}M/p^kM \cong p^{k-1}M'/p^kM'$이고, 차원 비교에 의해 두 차원은 같다.

**(4)의 증명.** $N = M \oplus M'$에서 스칼라배는 성분마다이므로 $p^jN = \{(p^jx, p^jx') : x \in M,\ x' \in M'\}$이고, 이것은 [[direct-sum-of-modules|가군의 유한 직합]]의 (7)의 부분가군의 직합 $p^jM \oplus p^jM'$이다. 같은 항목의 (8)을 $p^{k-1}M \oplus p^{k-1}M'$과 그 부분가군 $p^kM \oplus p^kM'$에 쓰면, 각 $(x, x') + p^kN$을 $(x + p^kM, x' + p^kM')$으로 보내는 동형사상
$$
\begin{aligned}
&p^{k-1}N/p^kN \\
&\quad \to (p^{k-1}M/p^kM) \\
&\qquad \oplus (p^{k-1}M'/p^kM')
\end{aligned}
$$
이 있다. 오른쪽의 직합은 $pD$에 죽는 $D$-가군이고, 그 $D/pD$-가군 구조는 성분마다의 스칼라배, 곧 두 $D/pD$-가군의 직합의 구조와 같다. 차원 비교와 자유 계수의 (4)의 (iii), (iv)에 의해 $\beta_{p,k}(N) = \beta_{p,k}(M) + \beta_{p,k}(M')$이다. $M$이 영가군이면 $V$도 영가군이고 [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 차원이 $0$이다.

**(5)의 증명.** [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 (3)의 (ii)를 거듭 쓰면 부분가군 $p^jD$는 $p^j$ 하나를 곱한 $(p^j)D$이고, 같은 (3)의 (iv)에 의해 그것은 주 아이디얼 $p^jD$와 같은 집합이다. 각 $a \in D$를 $p^{k-1}a + p^kD$로 보내는 함수 $g : D \to p^{k-1}D/p^kD$는 $D$-준동형이고 전사이다. $g(a) = 0$인 것은 정확히 $p^{k-1}a = p^kc$인 $c$가 있을 때이고, 소거에 의해 이것은 정확히 $a = pc$인 $c$가 있을 때, 곧 $a \in pD$일 때이다. 제1 동형 정리의 (3)에 의해 $D/pD \cong p^{k-1}D/p^kD$이고, 차원 비교에 의해 두 차원은 같다. 몫가군의 (6)의 (i)에 의해 $D$-가군 $D/pD$의 $D/pD$-가군 구조는 $(c + pD)(a + pD) = ca + pD$, 곧 체 $D/pD$를 자기 위의 벡터공간으로 본 것이고, 체 위의 차원의 (6)에 의해 그 차원은 $1$이다.

**(6)의 증명.** $N = D/dD$라 하자. 모든 $a \in D$에서 $p^j(a + dD) = p^ja + dD$이므로 $p^jN = \{p^ja + dD : a \in D\}$이다. 각 $a \in D$를 $(p^{k-1}a + dD) + p^kN$으로 보내는 함수 $f : D \to p^{k-1}N/p^kN$은 전사인 $D$-준동형이다. (1)의 $e$, $d'$을 쓰자.

$p^k \mid d$인 경우: (1)의 (ii)에 의해 $k \le e$이고 $dD \subseteq p^kD$이다. $f(a) = 0$인 것은 정확히 $p^{k-1}a - p^kb \in dD$인 $b$가 있을 때이다. 그러면 $p^{k-1}a \in p^kD$이고, (5)의 증명처럼 소거로 $a \in pD$이다. 거꾸로 $a = pc$이면 $p^{k-1}a + dD = p^k(c + dD) \in p^kN$이다. 그래서 $\operatorname{Ker} f = pD$이고, 제1 동형 정리의 (3)과 차원 비교와 (5)의 증명의 마지막 문장에 의해 $\beta_{p,k}(N) = 1$이다.

$p^k \nmid d$인 경우: (1)의 (ii)에 의해 $e \le k - 1$이다. (1)의 (iii)을 $c = d'$, $j = k - e \ge 1$에 쓰면 $p^{k-e}u + d'v = 1$인 $u$, $v$가 있다. 모든 $a \in D$에서
$$
\begin{aligned}
p^{k-1}a &= p^{k-1}a\,(p^{k-e}u + d'v) \\
&= p^k\bigl(p^{k-1-e}ua\bigr) \\
&\quad + d\bigl(p^{k-1-e}va\bigr)
\end{aligned}
$$
이므로 $p^{k-1}a + dD = p^k(p^{k-1-e}ua + dD) \in p^kN$이다. 그래서 $p^{k-1}N = p^kN$이고, 몫가군의 (5)에 의해 몫은 영가군이며 그 차원은 $0$이다.

$d$가 가역원이면 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (3)에 의해 $p^k \mid d$이면 $p^k \mid 1$이 되어 $p^k$가 가역원이고, 그러면 $p \mid p^k$이므로 $p$도 가역원이 되어 기약원이라는 것과 어긋난다. 그래서 $p^k \nmid d$이고 $\beta_{p,k}(D/dD) = 0$이다.

**(7)의 증명.** $\mathcal{Z}(d; r)$의 열 $Z_1, \dots, Z_{s+r}$에 대하여 각 성분은 유한생성 가군이다(몫가군의 (6)의 (iv)와 $D = D \cdot 1$). (6)과 (5)에 의해 $\beta_{p,k}(Z_i)$는 $i \le s$이면 $p^k \mid d_i$일 때 $1$, 아닐 때 $0$이고, $i > s$이면 $1$이다. $0 \le n \le s + r$인 $n$에 대하여 처음 $n$개의 직합 $W_n = \bigoplus_{i=1}^{n} Z_i$가 유한생성 가군이고
$$
\begin{aligned}
\beta_{p,k}(W_n) = {}&|\{i \in \{1, \dots, n\} : \\
&\ \beta_{p,k}(Z_i) = 1\}|
\end{aligned}
$$
임을 $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보이자. $n = 0$이면 $W_0$은 영가군이고(가군의 유한 직합의 (2)) 양쪽이 $0$이다. $n$에서 성립하고 $n + 1 \le s + r$이면, 가군의 유한 직합의 (9)의 (i)에 의해 $W_{n+1} \cong W_n \oplus Z_{n+1}$이다. [[finitely-generated-module-is-quotient-of-free|유한생성 가군은 자유 가군의 몫]]의 (3)의 (ii)에 의해 $W_{n+1}$은 유한생성이고, (3)과 (4)에 의해 $\beta_{p,k}(W_{n+1}) = \beta_{p,k}(W_n) + \beta_{p,k}(Z_{n+1})$이다. 오른쪽의 집합은 $\beta_{p,k}(Z_{n+1}) = 1$이면 $n$에서의 집합에 $n + 1$을 더한 것이고 아니면 같은 집합이므로, [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]에 의해 원소의 개수가 $\beta_{p,k}(Z_{n+1})$만큼 늘어난다.

$n = s + r$이면 $W_n = \mathcal{Z}(d; r)$이고, 집합 $\{i : \beta_{p,k}(Z_i) = 1\}$은 서로소인 두 집합 $\{i \in \{1, \dots, s\} : p^k \mid d_i\}$와 $\{s + 1, \dots, s + r\}$의 합집합이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]에 의해 그 개수는 $|\{i \in \{1, \dots, s\} : p^k \mid d_i\}| + r$이다.

$s = 0$이면 $\mathcal{Z}(d; r) = D^r$이므로 $\beta_{p,k}(D^r) = r$이다. 자유 계수가 $r$인 자유 가군 $M$은 자유 계수의 (4)의 (i)에 의해 $M \cong D^r$이므로 (3)에 의해 $\beta_{p,k}(M) = r$이다.

**(8)의 증명.** $p' = up$인 가역원 $u$가 있다. $p' = ab$이면 $p = (u^{-1}a)b$이므로 $u^{-1}a$나 $b$가 가역원이고, 따라서 $a$나 $b$가 가역원이다. $p'$은 $0$도 가역원도 아니므로([[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (3)) 기약원이다. $p'^j = u^jp^j$이고 $u^j$는 가역원이므로, 부분가군의 합과 교집합의 (3)의 (ii)에 의해 $p'^jM = u^j(p^jM) = p^jM$이다. $j = 1$, $M = D$로 두면 $p'D = pD$이다. 그래서 두 몫 $p'^{k-1}M/p'^kM$과 $p^{k-1}M/p^kM$은 같은 $D$-가군이고, 같은 체 $D/p'D = D/pD$ 위에서 같은 스칼라배 $(c + pD)v = cv$를 가지므로 차원이 같다.
:::

## 예시와 반례

:::example[ℤ/12ℤ의 셈 불변량]
$\mathbb{Z}$-가군 $\mathbb{Z}/12\mathbb{Z}$에서 $12 = 2^2 \cdot 3$이므로 (1)의 떼어 내기는 $p = 2$이면 $e = 2$, $d' = 3$이고 $p = 3$이면 $e = 1$, $d' = 4$입니다. (6)에 의해 $\beta_{2,1} = \beta_{2,2} = 1$, $\beta_{2,3} = 0$이고 $\beta_{3,1} = 1$, $\beta_{3,2} = 0$이며, $5$ 이상의 소수 $p$에서는 모두 $0$입니다.

직접 계산하면 $2(\mathbb{Z}/12\mathbb{Z})$는 짝수의 잉여류 여섯 개, $4(\mathbb{Z}/12\mathbb{Z})$는 $0, 4, 8$의 잉여류 세 개, $8(\mathbb{Z}/12\mathbb{Z})$는 다시 $0, 4, 8$의 잉여류 세 개입니다. 원소의 개수가 $12 \to 6 \to 3 \to 3$으로 줄어들고, 몫의 원소 개수 $2, 2, 1$이 각각 $2^1, 2^1, 2^0$이라 $\beta_{2,1} = \beta_{2,2} = 1$, $\beta_{2,3} = 0$과 맞습니다. $p^{k-1}$배에서 $p^k$배로 갈 때 차원 $\beta$인 $\mathbb{Z}/p\mathbb{Z}$ 위의 벡터공간 하나만큼 줄어들기 때문입니다.
:::

:::counterexample[원소의 개수가 같은 ℤ/4ℤ와 ℤ/2ℤ ⊕ ℤ/2ℤ는 β₂,₁로 갈린다]
$\mathbb{Z}/4\mathbb{Z}$와 $\mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z}$는 둘 다 원소가 네 개입니다. (6)과 (7)에 의해 $\beta_{2,1}(\mathbb{Z}/4\mathbb{Z}) = 1$이고 $\beta_{2,1}(\mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z}) = 2$이므로, (3)에 의해 두 가군은 동형이 아닙니다. 원소의 개수만으로는 두 가군을 가를 수 없고, 소멸 아이디얼($4\mathbb{Z}$와 $2\mathbb{Z}$)이나 셈 불변량 같은 다른 불변량이 필요합니다.
:::

## 확인 질문

:::check[ℤ-가군 ℤ에서 β₃,₅는 무엇인가?]
(5)에 의해 $1$입니다. $3^4\mathbb{Z}/3^5\mathbb{Z}$는 $3^4a + 3^5\mathbb{Z}$($a = 0, 1, 2$)의 세 원소로 된 가군이고, 체 $\mathbb{Z}/3\mathbb{Z}$ 위의 $1$차원 벡터공간입니다. $\mathbb{Z}$는 $3$배를 몇 번 해도 늘 한 차원씩 줄어듭니다.
:::

:::check[F가 체이고 p = X일 때 F[X]-가군 F[X]/X²F[X]의 β_{X,1}, β_{X,2}, β_{X,3}은 무엇인가?]
$X$는 $F[X]$의 기약원이고 $X^2$의 떼어 내기는 $e = 2$, $d' = 1$입니다. (6)에 의해 $\beta_{X,1} = \beta_{X,2} = 1$이고 $X^3 \nmid X^2$이므로 $\beta_{X,3} = 0$입니다.
:::
