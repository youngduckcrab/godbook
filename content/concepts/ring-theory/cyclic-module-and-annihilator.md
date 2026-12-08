---
title: 순환 가군과 소멸 아이디얼
title_en: Cyclic Modules and Annihilators
aliases: [소멸 아이디얼, 원소의 소멸 아이디얼, 가군의 소멸 아이디얼, 순환 가군의 분류, annihilator, annihilator of a module, cyclic module]
kind: theorem
field: ring-theory
msc: ["13C05"]
level: undergrad
summary: 원소 x 를 영원으로 보내는 스칼라 전체 Ann_R(x) 와 가군의 모든 원소를 영원으로 보내는 스칼라 전체 Ann_R(M) 은 아이디얼이다. Rx 는 R/Ann_R(x) 와 동형이고, 가군이 순환 가군인 것은 R/I 꼴과 동형일 때이며 그 I 는 소멸 아이디얼로 정해진다. 소멸 아이디얼은 동형사상으로 바뀌지 않고, R/I 의 소멸 아이디얼은 I 이다.
requires: [set, subset, function, injective-surjective-bijective, divisibility, field, ideal, quotient-ring, order-of-an-element, module, modules-vector-spaces-and-abelian-groups, matrix-over-a-ring, submodule, generated-submodule, restriction-of-scalars, module-homomorphism, kernel-and-image-of-module-homomorphism, module-homomorphism-examples, quotient-module, first-isomorphism-theorem-for-modules]
sources:
  - ref: macdonald-modern-algebra
    loc: "Bases, Free Modules, Vector Spaces 장, Generated Modules and Linear Independence 절의 Generated Modules 소절: 'Cyclic Module'(def-cyclic-module), source/main.ptx:14520–14527; 'Cyclic Modules'(ex-cyclic-modules), 14529–14547; 'Cyclic Modules and Ideals'(exe-every-cyclic-r-module-cong-to-ri-for-some-i), 14553–14575. Intro to Modules 장, Module Homomorphisms 절의 Quotient Modules 소절: 'Simple Modules'(exe-simple-modules), 14354–14373. Canonical Forms 장, The Cayley-Hamilton Theorem 절: 명제 'g(A)=0 iff g(x) Annihilates F^n_A'(prop-ga0-iff-gx-annihilates-fn_a), 18209–18234. Qualifying Exams 부록, June 2010 절의 Section II: Rings and Fields 소절: 'Problem 5', 32714–32856"
    checked: original
    note: "출처는 순환 가군을 한 원소로 생성되는 가군으로 정의하고(14520–14527), 연습문제에서 가군이 순환 가군인 것은 R/I 와 동형인 아이디얼 I 가 있을 때라고 진술한다(14553–14557). 그 풀이는 r 를 rm 으로 보내는 준동형의 핵을 I 로 두고 제1 동형 정리를 쓴다(14562–14574). 이 항목의 (3), (4)와 같은 길이다. 연습문제 앞의 문장 'More generally, cylic modules are those that can be expressed as a quotient of R by some ideal.'(14549–14551)도 (4)의 내용이다. Intro to Modules 장의 'Simple Modules'(exe-simple-modules, 14354–14373)의 풀이도 r 를 rm 으로 보내는 f 에 제1 동형 정리를 써 R/ker(f) ≅ M 을 얻는다(14366–14369). 'Standard Free Module Finitely Generated'(ex-standard-free-module-finitely-generated, 14593–14604)는 R/I 가 1 의 잉여류로 생성되는 순환 가군이라고 적는다(14602). (4)의 뒤 방향에서 쓰는 사실이다. 출처는 그 핵에 이름을 붙이지 않는다(14553–14575). 소멸 아이디얼 ann_R(M) 은 출처의 자격시험 문제 'Problem 5' 에서 정의되고(32718–32721), 그것이 양쪽 아이디얼이라는 것을 비가환환 위의 왼쪽 가군에 대해 보인다(32741–32769). 이 항목의 (1)의 Ann_R(M) 부분이다. 출처는 순환 가군의 예로 R = R·1 과 ℤ-가군이 순환인 것은 순환군일 때라는 것을 든다(14529–14547). 원소의 소멸 아이디얼 Ann_R(x) 는 이 항목이 Ann_R(M) 과 같은 꼴의 기호로 둔 것이다. 출처 Canonical Forms 장의 명제 'g(A)=0 iff g(x) Annihilates F^n_A' 는 F[x]-가군 F^n_A 의 소멸 아이디얼(annihilator ideal)을 {g(x) : 모든 v 에서 g(x) · v = 0} 으로 적고 최소다항식이 그 모닉 생성원이라고 적는다(18216–18218). (1)의 Ann_R(M) 을 R = F[x] 에 쓴 것이다. 같은 자격시험 문제의 둘째 물음은 |M| = 400 이고 ann_ℤ(M) = 20ℤ 인 아벨군 M 이 동형을 빼고 몇 가지인지 묻는다(32730–32731). 반례 '$\\mathbb{Z}$-가군 $\\mathbb{Z}$와 $\\mathbb{Z}^2$' 처럼 소멸 아이디얼이 같아도 동형이 아닌 가군이 있다는 것과 같은 발상이다."
proof: full
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$R$가 단위원을 갖는 가환환이고 $M$, $M'$이 [[module|가군]]의 뜻에서 $R$-가군이라 하자. 부분가군은 [[submodule|부분가군]]의 뜻이고, $Rx$와 유한생성 가군, 순환 가군은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이다. $R$-준동형, 동형사상과 $\cong$은 [[module-homomorphism|가군 준동형]]의 것이고, $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것이며, 몫가군 $M/N$과 $R$-가군 $R/I$는 [[quotient-module|몫가군]]의 것이다. $R$는 가군의 (3)의 (i)로 $R$-가군으로 본다.

**정의.** $x \in M$이면
$$\operatorname{Ann}_R(x) = \{r \in R : rx = 0_M\}$$
을 $x$의 **소멸 아이디얼**(annihilator)이라 하고, $r \in R$로서 모든 $x \in M$에서 $rx = 0_M$인 것 전체의 집합 $\operatorname{Ann}_R(M)$을 $M$의 **소멸 아이디얼**이라 한다. 괄호 안이 $M$의 원소이면 원소의 소멸 아이디얼, 가군이면 가군의 소멸 아이디얼이다. 부분가군 $N$의 소멸 아이디얼 $\operatorname{Ann}_R(N)$은 $N$을 제한한 연산으로 본 $R$-가군의 것이다. 선형대수 4 의 선형사상의 소멸 아이디얼 $I_T$는 이름이 같은 다른 정의이다.

다음이 성립한다.

1. (아이디얼) $x \in M$이면 $\operatorname{Ann}_R(x)$와 $\operatorname{Ann}_R(M)$은 $R$의 [[ideal|아이디얼]]이고 $\operatorname{Ann}_R(M) \subseteq \operatorname{Ann}_R(x)$이다. $\operatorname{Ann}_R(x)$는 모든 $r$에서 값이 $rx$인 $R$-준동형 $R \to M$의 핵이다. $\operatorname{Ann}_R(0_M) = R$이다. $\operatorname{Ann}_R(M) = R$인 것은 정확히 $M$이 영가군일 때이다.
2. (생성원으로 계산하기) $n$이 $0$ 이상인 정수이고 $x_1, \dots, x_n$이 $M$을 생성하면 $\operatorname{Ann}_R(M)$은 $1 \le k \le n$인 모든 $k$에서 $rx_k = 0_M$인 $r \in R$ 전체의 집합이다. 특히 $M = Rx$이면 $\operatorname{Ann}_R(M) = \operatorname{Ann}_R(x)$이다.
3. (한 원소가 생성한 부분가군) $x \in M$이면 함수 $R/\operatorname{Ann}_R(x) \to Rx$로서 모든 $r \in R$에서 $r + \operatorname{Ann}_R(x)$를 $rx$로 보내는 것이 정확히 하나 있고, 그것은 동형사상이다. 따라서 $Rx \cong R/\operatorname{Ann}_R(x)$이다.
4. (순환 가군) $M$이 순환 가군인 것은 정확히 $M \cong R/I$인 $R$의 아이디얼 $I$가 있을 때이다. 그때 $I = \operatorname{Ann}_R(M)$이다. 따라서 순환 가군 $M$은 $R/\operatorname{Ann}_R(M)$과 동형이다.
5. ($R/I$의 소멸 아이디얼) $I$가 $R$의 아이디얼이고 $a \in R$이면 $\operatorname{Ann}_R(a + I) = \{r \in R : ra \in I\}$이다. 특히 $\operatorname{Ann}_R(1 + I) = I$이고 $\operatorname{Ann}_R(R/I) = I$이다.
6. (준동형과 동형) $\varphi : M \to M'$이 $R$-준동형이고 $x \in M$이라 하자.
   - (i) $\operatorname{Ann}_R(x) \subseteq \operatorname{Ann}_R(\varphi(x))$이고, $\varphi$가 단사이면 등호이다.
   - (ii) $\operatorname{Ann}_R(M) \subseteq \operatorname{Ann}_R(\operatorname{Ran} \varphi)$이다. $\varphi : M \to M'$이 전사이면 $\operatorname{Ann}_R(M) \subseteq \operatorname{Ann}_R(M')$이다.
   - (iii) $M \cong M'$이면 $\operatorname{Ann}_R(M) = \operatorname{Ann}_R(M')$이다. 특히 $R$의 아이디얼 $I$, $J$에 대하여 $R/I \cong R/J$이면 $I = J$이다.
7. (부분가군과 몫가군) $N$이 $M$의 부분가군이면 $\operatorname{Ann}_R(M) \subseteq \operatorname{Ann}_R(N)$이고 $\operatorname{Ann}_R(M) \subseteq \operatorname{Ann}_R(M/N)$이다.
8. (몫환 위의 가군) $I$가 $R$의 아이디얼이면, $I \subseteq \operatorname{Ann}_R(M)$인 것은 정확히 모든 $a \in I$와 $x \in M$에서 $ax = 0_M$일 때이다. 그때 $I$가 진아이디얼이면 [[restriction-of-scalars|스칼라의 제한]]의 (4)의 (ii)에 의해 $M$은 $(r + I)x = rx$인 $R/I$-가군이다. 특히 $M$이 영가군이 아니면 $\operatorname{Ann}_R(M)$은 진아이디얼이고 $M$은 $R/\operatorname{Ann}_R(M)$-가군이다.
9. (체와 $\mathbb{Z}$)
   - (i) $R$가 [[field|체]] $F$이고 $x \ne 0_M$이면 $\operatorname{Ann}_F(x) = \{0\}$이다. 따라서 $M$이 영가군이 아니면 $\operatorname{Ann}_F(M) = \{0\}$이다.
   - (ii) $(G, +)$가 아벨군이고 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)로 $\mathbb{Z}$-가군으로 보자. $x \in G$의 위수([[order-of-an-element|원소의 위수]])가 유한하면 $\operatorname{Ann}_{\mathbb{Z}}(x) = \operatorname{ord}(x)\mathbb{Z}$이고, 무한하면 $\operatorname{Ann}_{\mathbb{Z}}(x) = \{0\}$이다.
:::

:::english
Let $R$ be a commutative ring with identity and $M$, $M'$ $R$-modules in the sense of the entry on modules. Submodules are those of the entry on submodules; $Rx$, finitely generated modules and cyclic modules are those of the entry on generated submodules. $R$-homomorphisms, isomorphisms and $\cong$ are those of the entry on module homomorphisms, $\operatorname{Ran}$ is that of the entry on kernels and images of module homomorphisms, and quotient modules $M/N$ and the $R$-module $R/I$ are those of the entry on quotient modules. $R$ is regarded as an $R$-module by (3)(i) of the entry on modules.

**Definition.** For $x \in M$, $\operatorname{Ann}_R(x) = \{r \in R : rx = 0_M\}$ is the **annihilator** of $x$, and $\operatorname{Ann}_R(M) = \{r \in R : rx = 0_M \text{ for all } x \in M\}$ is the **annihilator** of $M$. If the argument is an element of $M$ it is the annihilator of the element; if it is a module, of the module. The annihilator $\operatorname{Ann}_R(N)$ of a submodule $N$ is that of the $R$-module $N$ with the restricted operations. The annihilator $I_T$ of a linear map in Linear Algebra 4 is a different definition with the same name.

1. (Ideals) For $x \in M$, $\operatorname{Ann}_R(x)$ and $\operatorname{Ann}_R(M)$ are ideals of $R$, and $\operatorname{Ann}_R(M) \subseteq \operatorname{Ann}_R(x)$. $\operatorname{Ann}_R(x)$ is the kernel of the $R$-homomorphism $R \to M$ sending $r$ to $rx$. $\operatorname{Ann}_R(0_M) = R$. $\operatorname{Ann}_R(M) = R$ exactly when $M$ is a zero module.
2. (Computing with generators) If $n \ge 0$ and $x_1, \dots, x_n$ generate $M$, then $\operatorname{Ann}_R(M)$ is the set of $r \in R$ with $rx_k = 0_M$ for all $1 \le k \le n$. In particular, if $M = Rx$ then $\operatorname{Ann}_R(M) = \operatorname{Ann}_R(x)$.
3. (The submodule generated by one element) For $x \in M$ there is exactly one function $R/\operatorname{Ann}_R(x) \to Rx$ sending $r + \operatorname{Ann}_R(x)$ to $rx$ for all $r \in R$, and it is an isomorphism. Hence $Rx \cong R/\operatorname{Ann}_R(x)$.
4. (Cyclic modules) $M$ is cyclic exactly when $M \cong R/I$ for some ideal $I$ of $R$. In that case $I = \operatorname{Ann}_R(M)$. Hence a cyclic module $M$ is isomorphic to $R/\operatorname{Ann}_R(M)$.
5. (Annihilators in $R/I$) If $I$ is an ideal of $R$ and $a \in R$, then $\operatorname{Ann}_R(a + I) = \{r \in R : ra \in I\}$. In particular $\operatorname{Ann}_R(1 + I) = I$ and $\operatorname{Ann}_R(R/I) = I$.
6. (Homomorphisms and isomorphisms) Let $\varphi : M \to M'$ be an $R$-homomorphism and $x \in M$.
   - (i) $\operatorname{Ann}_R(x) \subseteq \operatorname{Ann}_R(\varphi(x))$, with equality if $\varphi$ is injective.
   - (ii) $\operatorname{Ann}_R(M) \subseteq \operatorname{Ann}_R(\operatorname{Ran} \varphi)$. If $\varphi : M \to M'$ is surjective, $\operatorname{Ann}_R(M) \subseteq \operatorname{Ann}_R(M')$.
   - (iii) If $M \cong M'$ then $\operatorname{Ann}_R(M) = \operatorname{Ann}_R(M')$. In particular, for ideals $I$, $J$ of $R$, $R/I \cong R/J$ implies $I = J$.
7. (Submodules and quotient modules) If $N$ is a submodule of $M$, then $\operatorname{Ann}_R(M) \subseteq \operatorname{Ann}_R(N)$ and $\operatorname{Ann}_R(M) \subseteq \operatorname{Ann}_R(M/N)$.
8. (Modules over a quotient ring) For an ideal $I$ of $R$, $I \subseteq \operatorname{Ann}_R(M)$ exactly when $ax = 0_M$ for all $a \in I$ and $x \in M$. Then, if $I$ is proper, $M$ is an $R/I$-module with $(r + I)x = rx$ by (4)(ii) of the entry on restriction of scalars. In particular, if $M$ is not a zero module, $\operatorname{Ann}_R(M)$ is a proper ideal and $M$ is an $R/\operatorname{Ann}_R(M)$-module.
9. (Fields and $\mathbb{Z}$)
   - (i) If $R$ is a field $F$ and $x \ne 0_M$, then $\operatorname{Ann}_F(x) = \{0\}$. Hence $\operatorname{Ann}_F(M) = \{0\}$ if $M$ is not a zero module.
   - (ii) Let $(G, +)$ be an abelian group regarded as a $\mathbb{Z}$-module by (2) of the entry on modules, vector spaces and abelian groups. If $x \in G$ has finite order, $\operatorname{Ann}_{\mathbb{Z}}(x) = \operatorname{ord}(x)\mathbb{Z}$; if it has infinite order, $\operatorname{Ann}_{\mathbb{Z}}(x) = \{0\}$.
:::

## 직관

$\operatorname{Ann}_R(x)$는 "$x$를 지우는 스칼라"를 모은 것입니다. $\mathbb{Z}$-가군, 곧 아벨군에서는 $x$를 몇 번 더하면 영원이 되는지를 모은 것이므로 원소의 위수를 아이디얼로 적은 것입니다((9)의 (ii)). 위수가 하나의 수가 아니라 아이디얼로 바뀐 까닭은, 일반 환에서는 "가장 작은 양수" 같은 것이 없기 때문입니다.

(3)은 한 원소가 생성한 부분가군의 구조를 그 원소의 소멸 아이디얼이 모두 정한다는 것입니다. $r$를 $rx$로 보내는 전사 준동형 $R \to Rx$의 핵이 $\operatorname{Ann}_R(x)$이므로, 제1 동형 정리가 바로 $Rx \cong R/\operatorname{Ann}_R(x)$를 줍니다. 그래서 순환 가군은 모두 $R/I$ 꼴이고, (5)와 (6)에 의해 그 $I$는 가군에서 다시 읽어 낼 수 있습니다. 순환 가군에 대해서는 소멸 아이디얼이 동형류를 완전히 가립니다. 순환 가군이 아니면 그렇지 않습니다(아래 반례).

## 증명

:::idea
$\operatorname{Ann}_R(x)$는 $r$를 $rx$로 보내는 준동형의 핵이므로 아이디얼이고, 그 준동형의 상이 $Rx$이므로 제1 동형 정리가 (3)을 준다. 나머지는 정의를 펼쳐 "$rx = 0_M$"이 준동형과 생성원을 따라 어떻게 옮겨지는지 보는 것이다.
:::

:::hint
(2)에서 $r$가 모든 $x_k$를 지우면 $r\sum_k s_k x_k = \sum_k s_k (rx_k)$이다.
:::

:::hint
(4)의 "그때 $I = \operatorname{Ann}_R(M)$"은 (5)의 $\operatorname{Ann}_R(R/I) = I$와 (6)의 (iii)을 잇는다.
:::

:::proof
**1의 증명.** [[module-homomorphism-examples|가군 준동형의 예]]의 (2)에 의해 모든 $r$에서 값이 $rx$인 함수 $R \to M$은 $R$-준동형이고, 그 핵 $\{r \in R : rx = 0_M\} = \operatorname{Ann}_R(x)$는 $R$의 아이디얼이다. $r \in \operatorname{Ann}_R(M)$이면 정의에 의해 $rx = 0_M$이므로 $\operatorname{Ann}_R(M) \subseteq \operatorname{Ann}_R(x)$이다.

$\operatorname{Ann}_R(M)$이 아이디얼인 것은 [[ideal|아이디얼]]의 (1)의 판정법으로 본다. [[module|가군]]의 (1)의 (i)에 의해 모든 $x$에서 $0x = 0_M$이므로 $0 \in \operatorname{Ann}_R(M)$이다. $a, b \in \operatorname{Ann}_R(M)$이면 가군의 (1)의 (iii)에 의해 모든 $x$에서 $(a - b)x = ax - bx = 0_M$이다. $a \in \operatorname{Ann}_R(M)$이고 $r \in R$이면 모든 $x$에서 가군의 정의의 결합 법칙과 (1)의 (i)에 의해 $(ra)x = r(ax) = r0_M = 0_M$이고, $R$가 가환환이므로 $ar = ra$이다. 따라서 왼쪽 흡수와 오른쪽 흡수가 성립한다.

$0_M$에 대하여 가군의 (1)의 (i)에 의해 모든 $r$에서 $r0_M = 0_M$이므로 $\operatorname{Ann}_R(0_M) = R$이다. $M = \{0_M\}$이면 같은 까닭으로 $\operatorname{Ann}_R(M) = R$이다. 거꾸로 $\operatorname{Ann}_R(M) = R$이면 $1 \in \operatorname{Ann}_R(M)$이므로 모든 $x$에서 $x = 1x = 0_M$이고, $M = \{0_M\}$은 원소가 하나인 가군, 곧 영가군이다.

**2의 증명.** $1 \le k \le n$인 모든 $k$에서 $rx_k = 0_M$인 $r \in R$ 전체의 집합을 $A$라 하자. 모든 $x_k$는 $M$의 원소이므로 $\operatorname{Ann}_R(M) \subseteq A$이다. 거꾸로 $r \in A$이고 $x \in M$이면 $x_1, \dots, x_n$이 $M$을 생성하므로 $x = \sum_{k=1}^{n} s_k x_k$인 $s_1, \dots, s_n \in R$가 있다. 가군의 (2)의 (iv)에 의해 $rx = \sum_{k=1}^{n} (rs_k) x_k$이고, $R$가 가환환이므로 $rs_k = s_k r$이며 가군의 정의의 결합 법칙에 의해 $(s_k r)x_k = s_k(rx_k)$이다. 따라서
$$
\begin{aligned}
rx &= \sum_{k=1}^{n} (rs_k) x_k = \sum_{k=1}^{n} s_k (rx_k) \\
&= \sum_{k=1}^{n} s_k 0_M = 0_M
\end{aligned}
$$
이다. 마지막 등호는 가군의 (1)의 (i)과 (2)의 (v)를 $0_M$의 합에 쓴 것이다. $n = 0$이면 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 (2)의 (i)에 의해 $M = \{0_M\}$이고 두 쪽 모두 $R$이다. $M = Rx$이면 생성한 부분가군의 (2)의 (ii)에 의해 길이 $1$인 열 $x$가 $M$을 생성하므로 $\operatorname{Ann}_R(M) = \{r : rx = 0_M\} = \operatorname{Ann}_R(x)$이다.

**3의 증명.** (1)의 준동형 $\mu : R \to M$, $\mu(r) = rx$의 상은 $Rx$이고([[module-homomorphism-examples|가군 준동형의 예]]의 (2)) 핵은 $\operatorname{Ann}_R(x)$이다. [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (2)에 의해 함수 $R/\operatorname{Ann}_R(x) \to Rx$로서 모든 $r$에서 $r + \operatorname{Ann}_R(x)$를 $\mu(r) = rx$로 보내는 것이 정확히 하나 있고 그것은 동형사상이다.

**5의 증명.** [[quotient-module|몫가군]]의 (6)의 (i)에 의해 $r(a + I) = ra + I$이고, 몫가군의 (2)에 의해 이것이 영원 $I$인 것은 정확히 $ra \in I$일 때이다. $a = 1$로 두면 $\operatorname{Ann}_R(1 + I) = \{r : r \in I\} = I$이다. 몫가군의 (6)의 (iv)에 의해 $R/I = R(1 + I)$이므로 (2)에 의해 $\operatorname{Ann}_R(R/I) = \operatorname{Ann}_R(1 + I) = I$이다.

**6의 증명.** (i) $rx = 0_M$이면 [[module-homomorphism|가군 준동형]]의 정의와 (1)에 의해 $r\varphi(x) = \varphi(rx) = \varphi(0_M) = 0_{M'}$이다. $\varphi$가 단사이고 $r\varphi(x) = 0_{M'}$이면 $\varphi(rx) = 0_{M'} = \varphi(0_M)$이므로 $rx = 0_M$이다.

(ii) $r \in \operatorname{Ann}_R(M)$이고 $\varphi(x) \in \operatorname{Ran} \varphi$이면 (i)에 의해 $r\varphi(x) = 0_{M'}$이다. $\varphi$가 전사이면 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (3)에 의해 $\operatorname{Ran} \varphi = M'$이다.

(iii) $\varphi : M \to M'$이 동형사상이면 (ii)에 의해 $\operatorname{Ann}_R(M) \subseteq \operatorname{Ann}_R(M')$이고, 가군 준동형의 (4)의 (i)에 의해 $\varphi^{-1} : M' \to M$도 전사인 $R$-준동형이므로 $\operatorname{Ann}_R(M') \subseteq \operatorname{Ann}_R(M)$이다. $R/I \cong R/J$이면 (5)에 의해 $I = \operatorname{Ann}_R(R/I) = \operatorname{Ann}_R(R/J) = J$이다.

**4의 증명.** $M$이 순환 가군이면 $M = Rx$인 $x$가 있고, (3)에 의해 $M \cong R/\operatorname{Ann}_R(x)$이다. 거꾸로 $M \cong R/I$이면, 몫가군의 (6)의 (iv)에 의해 $R/I = R(1 + I)$는 순환 가군이므로 핵과 상의 (6)의 (iii)에 의해 $M$도 순환 가군이다. 그때 (6)의 (iii)과 (5)에 의해 $\operatorname{Ann}_R(M) = \operatorname{Ann}_R(R/I) = I$이다. 따라서 순환 가군 $M$은 $R/\operatorname{Ann}_R(M)$과 동형이다.

**7의 증명.** $r \in \operatorname{Ann}_R(M)$이면 $N$의 원소도 $M$의 원소이므로 $r$가 지우고, $N$의 스칼라배는 $M$의 것을 제한한 것이므로([[submodule|부분가군]]의 (2)) $r \in \operatorname{Ann}_R(N)$이다. 또 몫가군의 (2)에 의해 모든 $x$에서 $r(x + N) = rx + N = 0_M + N = N$이므로 $r \in \operatorname{Ann}_R(M/N)$이다.

**8의 증명.** 앞 문장은 $\operatorname{Ann}_R(M)$의 정의 그대로이다. 그때 $I$가 진아이디얼이면 [[restriction-of-scalars|스칼라의 제한]]의 (4)의 (ii)의 가정이 성립하므로 $M$은 $(r + I)x = rx$인 $R/I$-가군이다. $M$이 영가군이 아니면 (1)에 의해 $\operatorname{Ann}_R(M) \ne R$이므로 $I = \operatorname{Ann}_R(M)$으로 둘 수 있다.

**9의 증명.** (i) $r \ne 0$이고 $rx = 0_M$이면 [[field|체]]의 정의에 의해 $r$의 역원 $r^{-1}$이 있고, 가군의 정의의 두 법칙 $1x = x$와 $(r^{-1}r)x = r^{-1}(rx)$, 그리고 가군의 (1)의 (i)에 의해 $x = 1x = (r^{-1}r)x = r^{-1}(rx) = r^{-1}0_M = 0_M$이다. 따라서 $x \ne 0_M$이면 $\operatorname{Ann}_F(x) = \{0\}$이다. $M$이 영가군이 아니면 $x \ne 0_M$인 $x$가 있고, (1)에 의해 $\{0\} \subseteq \operatorname{Ann}_F(M) \subseteq \operatorname{Ann}_F(x) = \{0\}$이다.

(ii) [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)의 (ii)에 의해 정수 $k$와 $x$의 스칼라배 $kx$는 정수배 $k \cdot x$이다. $x$의 위수가 유한하고 $n = \operatorname{ord}(x)$이면 [[order-of-an-element|원소의 위수]]의 (2)를 (7)의 덧셈 표기로 읽어 $k \cdot x = 0$인 것은 정확히 $n \mid k$일 때, 곧 $k \in n\mathbb{Z}$일 때이다. 위수가 무한하면 같은 항목의 (4)에 의해 $k \cdot x = 0$인 정수 $k$는 $0$뿐이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}$-가군 $\mathbb{Z}_{12}$의 원소의 소멸 아이디얼]
$\mathbb{Z}_{12}$를 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)로 $\mathbb{Z}$-가군으로 보고, 같은 번호의 (iv)대로 $k[a] = [ka]$로 계산한다. $[8]$에 대하여 $k[8] = [8k]$가 $[0]$인 것은 $12$가 $8k$를 나눌 때이다. $k = 3j$이면 $8k = 24j$이므로 그렇고, 거꾸로 $8k = 12m$이면 $2k = 3m$이고 $k = 3k - 2k = 3(k - m)$이다. 따라서 $\operatorname{Ann}_{\mathbb{Z}}([8]) = 3\mathbb{Z}$이고, (3)에 의해
$$\mathbb{Z}[8] = \{[0], [8], [4]\} \cong \mathbb{Z}/3\mathbb{Z}$$
이다. 동형사상은 $k + 3\mathbb{Z}$를 $[8k]$로 보낸다. 같은 방식으로 $\operatorname{Ann}_{\mathbb{Z}}([3]) = 4\mathbb{Z}$, $\operatorname{Ann}_{\mathbb{Z}}([6]) = 2\mathbb{Z}$이다. $[1]$은 $\mathbb{Z}_{12}$를 생성하므로 (2)에 의해 $\operatorname{Ann}_{\mathbb{Z}}(\mathbb{Z}_{12}) = \operatorname{Ann}_{\mathbb{Z}}([1]) = 12\mathbb{Z}$이다. 이것은 [[order-of-an-element|원소의 위수]]의 (7)의 $\operatorname{ord}([1]) = 12$와 (9)의 (ii)가 주는 값과 같다.
:::

:::counterexample[$\mathbb{Z}$-가군 $\mathbb{Z}$와 $\mathbb{Z}^2$]
두 $\mathbb{Z}$-가군 $\mathbb{Z}$와 $\mathbb{Z}^2$([[module|가군]]의 (3)의 (i), (ii))의 소멸 아이디얼은 둘 다 $\{0\}$이다. $k \cdot 1 = k$와 $k(1, 0) = (k, 0)$은 $k = 0$일 때만 영원이기 때문이다. 그런데 두 가군은 동형이 아니다. $\mathbb{Z} = \mathbb{Z}1$은 순환 가군이지만 $\mathbb{Z}^2$는 순환 가군이 아니다. $\mathbb{Z}^2 = \mathbb{Z}(a, b)$라 하면 $(1, 0) = n(a, b)$, $(0, 1) = m(a, b)$인 정수 $n$, $m$이 있다. $na = 1$이므로 $n \ne 0$이고, $nb = 0$이므로 $b = 0$인데, 그러면 $mb = 0 \ne 1$이다. [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (6)의 (iii)에 의해 동형사상은 순환 가군을 순환 가군으로 옮기므로 $\mathbb{Z} \not\cong \mathbb{Z}^2$이다. (6)의 (iii)의 역은 성립하지 않는다. 소멸 아이디얼이 동형류를 가리는 것은 (4)대로 순환 가군끼리일 때이다.
:::

## 확인 질문

:::check[$R$-가군 $R$의 소멸 아이디얼은?]
$\{0\}$이다. $R = R1$이므로 (2)에 의해 $\operatorname{Ann}_R(R) = \operatorname{Ann}_R(1) = \{r : r1 = 0\} = \{0\}$이다. (5)를 $I = \{0\}$에 쓴 것과도 맞는다. [[quotient-module|몫가군]]의 (5)에 의해 $\pi_{\{0\}} : R \to R/\{0\}$은 동형사상이고, $\operatorname{Ann}_R(R/\{0\}) = \{0\}$이다.
:::

:::check[$\mathbb{Z}$-가군 $\mathbb{Z}/4\mathbb{Z}$와 $\mathbb{Z}/6\mathbb{Z}$는 동형인가?]
아니다. (5)에 의해 두 가군의 소멸 아이디얼은 각각 $4\mathbb{Z}$와 $6\mathbb{Z}$이고, $4 \notin 6\mathbb{Z}$이므로 서로 다르다. (6)의 (iii)에 의해 동형인 가군의 소멸 아이디얼은 같다. 원소의 개수가 $4$와 $6$으로 다르다는 것으로도 알 수 있다.
:::
