---
title: 위수가 작은 군의 분류
title_en: Classification of Groups of Small Order
aliases: [원소가 11개 이하인 군, 원소가 11개 이하인 군의 분류, 위수 11 이하인 군, classification of groups of order at most 11]
kind: theorem
field: group-theory
msc: ["20"]
level: undergrad
summary: "원소가 n개(1 ≤ n ≤ 11)인 군은 표의 n의 줄에 있는 군 가운데 정확히 하나와 동형이다. 같은 줄의 군들은 아벨군인지, 순환군인지, 위수가 2인 원소의 개수로 서로 구별되고, 동형인 것끼리 묶은 가짓수는 n = 1, …, 11에서 1, 1, 1, 2, 1, 2, 1, 5, 2, 2, 1이다. 원소가 11개 이하이고 아벨군이 아닌 군은 D₃, D₄, Q₈, D₅ 가운데 하나와 동형이다."
requires: [set, subset, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, disjoint-union-count, prime-number, divisibility, even-and-odd, greatest-common-divisor, prime-power-divisors, factorial, finite-products-in-a-commutative-ring, group, subgroup, power-in-a-group, order-of-an-element, cyclic-subgroup, order-of-cyclic-subgroup, order-divides-group-order, group-homomorphism, group-isomorphism, number-groups, external-direct-product, finite-direct-product, direct-product-of-cyclic-groups, torsion-subsets-of-abelian-groups, group-of-order-p-squared, classification-of-finite-abelian-groups, dihedral-group, recognizing-dihedral-group, groups-of-order-2p, quaternion-group, nonabelian-groups-of-order-8, symmetric-group, cycle-permutation, order-of-symmetric-group, left-coset, normal-subgroup, quotient-group, solvable-group-examples]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "15.5절 A Project와 Table 15.21 (p.188–189); 9.4 Exercises, 연습문제 11 (p.122)과 그 힌트 (p.325); 3.5 Exercises, 연습문제 15, 17 (p.41)과 그 힌트 (p.320); 9.1절 Definition and Examples, Corollary 9.9 (p.116); 9.4 Exercises, 연습문제 28 (p.123), 55 (p.124); 15.2절 Examples and Applications, Example 15.16 (p.185); 9.2절 Direct Products, Example 9.15 (p.118); 13.4 Exercises, 연습문제 1 (p.165); 15.4 Exercises, 연습문제 20 (p.187); 3.5 Exercises, 연습문제 34 (p.42); 9.4 Exercises, 연습문제 10 (p.122); 15.2절 Example 15.12 (p.184); 6.4절 Reading Questions, 3 (p.78); 13.2절 Example 13.19 (p.165); 3.2절 Example 3.13 (p.35)"
    checked: original
    note: "출처 15.5절 A Project(p.188, 과제의 목록은 p.189)는 위수가 60 이하인 군을 동형인 것끼리 분류하는 일을 과제로 두고(과제 2: n = 1, …, 60 마다 군의 개수를 찾아라, 과제 3: 실제 군을 찾아라), Table 15.21(p.189)은 n = 1–11 의 칸을 모두 '?' 로 비워 둔다(12 는 5, 15 는 1). 이 항목은 n ≤ 11 의 칸을 채운다. 출처에서 이 진술의 조각은 다음과 같다: 위수가 소수 p 인 군은 Z_p 와 동형(Corollary 9.9, p.116, 연습문제 9.4.28, p.123), 위수 2p 인 군(연습문제 9.4.55, p.124), 위수 4, 9 인 군은 아벨군(Example 15.16, p.185, Corollary 14.16 을 들어), 서로 동형이 아닌 위수 8 인 군 다섯(연습문제 9.4.11, p.122, 힌트 p.325 는 아벨군 셋과 아벨군이 아닌 군 둘이라고 적는다), 원소가 8 개인 서로 다른 군 셋(연습문제 3.5.17, p.41, 힌트 p.320 'The are five different groups of order 8.'), 원소가 6 개인 군이 모두 아벨군인지(연습문제 3.5.15, p.41, 힌트 p.320 은 원소가 6 개인 아벨군이 아닌 군이 있다고 적는다), 위수 40 이하의 아벨군을 모두 찾기(연습문제 13.4.1, p.165). 증명은 이 강의와 앞 강의의 항목(위수 2p, 위수 p², 원소가 8 개인 아벨군이 아닌 군, 유한 아벨군의 분류)을 모아 쓴다. (1)–(3)에서 위수가 2 인 원소로 군을 가르는 것은 출처 Example 9.15(p.118, Z2 × Z2 의 항등원이 아닌 원소는 모두 위수 2 이고 Z4 는 순환군이라 둘은 동형이 아니다)와 같은 발상이다. (6)은 출처 연습문제 15.4.20(p.187, 아벨군이 아니고 위수가 홀수인 군의 가장 작은 위수를 묻는다)에 대해, 그 위수가 11 보다 크다는 것을 준다. 예시 '$S_4$를 $V$로 나눈 몫군'이 얻는 D₃ 은 출처 Example 3.13(p.35)이 정삼각형의 대칭군을 'S3 or D3' 로 적는 군과 같은 대상이다. 그 예시의 V 는 출처 6.4절 Reading Questions 3(p.78)과 Example 13.19(p.165)의 부분군과 같은 대상이고, 원소가 6 개인 군을 알려진 군으로 알아보는 것은 연습문제 9.4.10(p.122, 3 × 3 치환행렬 여섯이 이루는 군)과 같은 발상이다. 반례 '$\\mathbb{Z}_9$와 $\\mathbb{Z}_3 \\times \\mathbb{Z}_3$'의 두 군은 출처 연습문제 3.5.34(p.42, 부분군으로 Z3 × Z3 이 Z9 와 다름을 보여라)와 Example 15.12(p.184)의 군과 같은 대상이다. 확인 질문 '원소가 $6$개인 군에서 위수가 $2$인 원소가 하나뿐이면 그 군은 무엇과 동형인가?'는 연습문제 3.5.15(p.41)와 같은 위수의 군을 다룬다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(표의 값, 출처 인용 대조). 자기 검토에서 경계 경우의 일반 문장 6건, 이름 없는 작은 사실 3건을 고쳤다."
added: 2026-12-02
---

:::statement
$n$이 $1 \le n \le 11$인 정수라 하자. 군과 아벨군은 [[group|군]], 동형과 $\cong$은 [[group-isomorphism|군의 동형]], 위수 $\operatorname{ord}$는 [[order-of-an-element|원소의 위수]], 순환군은 [[cyclic-subgroup|순환 부분군]]의 것이다. 덧셈 표기로 쓰는 $(\mathbb{Z}_m, +)$($m$은 자연수)를 $\mathbb{Z}_m$으로 쓰고([[number-groups|수로 이루어진 군]]의 (4)), $\mathbb{Z}_a \times \mathbb{Z}_b$는 [[external-direct-product|두 군의 직곱]], $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$는 [[finite-direct-product|여러 군의 직곱]]의 것이다. $D_3$, $D_4$, $D_5$는 [[dihedral-group|이면체군]], $Q_8$은 [[quaternion-group|사원수군]], $T_2(G)$는 [[torsion-subsets-of-abelian-groups|아벨군의 m-꼬임 부분군과 m제곱 부분군]]의 것이다. 유한군 $G$에서 **위수가 $2$인 원소의 개수**란 집합 $\{x \in G : \operatorname{ord}(x) = 2\}$의 원소의 개수이다.

1. (위수가 $2$인 원소) $G$가 군이고 $e$가 그 항등원이며 $x \in G$이면, $x$의 위수가 유한하고 $\operatorname{ord}(x) = 2$인 것은 정확히 $x \ne e$이고 $x^2 = e$일 때이다. $G$와 $G'$이 유한군이고 $G \cong G'$이면 $G$에서 위수가 $2$인 원소의 개수와 $G'$에서 위수가 $2$인 원소의 개수는 같다. $G$가 유한군이고 아벨군이면 $G$에서 위수가 $2$인 원소의 개수는 $|T_2(G)| - 1$이다.
2. (목록) 아래 표의 열아홉 군은 각각 원소가 그 줄의 $n$개인 유한군이고, 아벨군인지("아벨" 칸), 순환군인지("순환" 칸), 위수가 $2$인 원소의 개수("위수 $2$" 칸)가 표에 적은 것과 같다.

   | $n$ | 군 | 아벨 | 순환 | 위수 $2$ |
   |---|---|---|---|---|
   | $1$ | $\mathbb{Z}_1$ | 예 | 예 | $0$ |
   | $2$ | $\mathbb{Z}_2$ | 예 | 예 | $1$ |
   | $3$ | $\mathbb{Z}_3$ | 예 | 예 | $0$ |
   | $4$ | $\mathbb{Z}_4$ | 예 | 예 | $1$ |
   | $4$ | $\mathbb{Z}_2 \times \mathbb{Z}_2$ | 예 | 아님 | $3$ |
   | $5$ | $\mathbb{Z}_5$ | 예 | 예 | $0$ |
   | $6$ | $\mathbb{Z}_6$ | 예 | 예 | $1$ |
   | $6$ | $D_3$ | 아님 | 아님 | $3$ |
   | $7$ | $\mathbb{Z}_7$ | 예 | 예 | $0$ |
   | $8$ | $\mathbb{Z}_8$ | 예 | 예 | $1$ |
   | $8$ | $\mathbb{Z}_2 \times \mathbb{Z}_4$ | 예 | 아님 | $3$ |
   | $8$ | $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$ | 예 | 아님 | $7$ |
   | $8$ | $D_4$ | 아님 | 아님 | $5$ |
   | $8$ | $Q_8$ | 아님 | 아님 | $1$ |
   | $9$ | $\mathbb{Z}_9$ | 예 | 예 | $0$ |
   | $9$ | $\mathbb{Z}_3 \times \mathbb{Z}_3$ | 예 | 아님 | $0$ |
   | $10$ | $\mathbb{Z}_{10}$ | 예 | 예 | $1$ |
   | $10$ | $D_5$ | 아님 | 아님 | $5$ |
   | $11$ | $\mathbb{Z}_{11}$ | 예 | 예 | $0$ |

3. (서로 동형이 아니다) 표에서 같은 $n$의 줄에 있는 서로 다른 두 군은 아벨군인지, 순환군인지, 위수가 $2$인 원소의 개수 가운데 적어도 하나가 다르고, 서로 동형이 아니다.
4. (분류) $G$가 유한군이고 $|G| = n$이면 $G$는 표에서 $n$의 줄에 있는 군 가운데 정확히 하나와 동형이다.
5. (가짓수) 따라서 원소가 $n$개인 군을 동형인 것끼리 묶으면 $n = 1, 2, \dots, 11$에서 차례로 $1, 1, 1, 2, 1, 2, 1, 5, 2, 2, 1$가지이다.
6. (아벨군이 아닌 군) 원소가 $n$개이고 아벨군이 아닌 군이 있는 것은 정확히 $n$이 $6$, $8$, $10$ 가운데 하나일 때이다. 곧 $n$이 $1, 2, 3, 4, 5, 7, 9, 11$ 가운데 하나이면 원소가 $n$개인 군은 모두 아벨군이다. 원소가 $n$개이고 아벨군이 아닌 군 $G$는 $n = 6$이면 $G \cong D_3$이고, $n = 8$이면 $D_4$와 $Q_8$ 가운데 정확히 하나와 동형이며, $n = 10$이면 $G \cong D_5$이다.
:::

:::english
Let $n$ be an integer with $1 \le n \le 11$. Groups and abelian groups, isomorphism and $\cong$, the order $\operatorname{ord}$ of an element and cyclic groups are as in the corresponding entries. We write $\mathbb{Z}_m$ for the additively written group $(\mathbb{Z}_m, +)$ ($m$ a natural number); $\mathbb{Z}_a \times \mathbb{Z}_b$ is the direct product of two groups and $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$ is the direct product of finitely many groups. $D_3$, $D_4$, $D_5$ are the dihedral groups, $Q_8$ is the quaternion group, and $T_2(G)$ is the $2$-torsion subgroup. For a finite group $G$, the **number of elements of order $2$** is the number of elements of the set $\{x \in G : \operatorname{ord}(x) = 2\}$.

1. (Elements of order $2$) If $G$ is a group with identity $e$ and $x \in G$, then $x$ has finite order with $\operatorname{ord}(x) = 2$ if and only if $x \ne e$ and $x^2 = e$. If $G$ and $G'$ are finite groups with $G \cong G'$, then $G$ and $G'$ have the same number of elements of order $2$. If $G$ is a finite abelian group, then the number of elements of order $2$ in $G$ is $|T_2(G)| - 1$.
2. (The list) Each of the nineteen groups in the table below is a finite group with the $n$ of its row as number of elements, and whether it is abelian (column "abelian"), whether it is cyclic (column "cyclic"), and its number of elements of order $2$ (column "ord $2$") are as given in the table.

   | $n$ | group | abelian | cyclic | ord $2$ |
   |---|---|---|---|---|
   | $1$ | $\mathbb{Z}_1$ | yes | yes | $0$ |
   | $2$ | $\mathbb{Z}_2$ | yes | yes | $1$ |
   | $3$ | $\mathbb{Z}_3$ | yes | yes | $0$ |
   | $4$ | $\mathbb{Z}_4$ | yes | yes | $1$ |
   | $4$ | $\mathbb{Z}_2 \times \mathbb{Z}_2$ | yes | no | $3$ |
   | $5$ | $\mathbb{Z}_5$ | yes | yes | $0$ |
   | $6$ | $\mathbb{Z}_6$ | yes | yes | $1$ |
   | $6$ | $D_3$ | no | no | $3$ |
   | $7$ | $\mathbb{Z}_7$ | yes | yes | $0$ |
   | $8$ | $\mathbb{Z}_8$ | yes | yes | $1$ |
   | $8$ | $\mathbb{Z}_2 \times \mathbb{Z}_4$ | yes | no | $3$ |
   | $8$ | $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$ | yes | no | $7$ |
   | $8$ | $D_4$ | no | no | $5$ |
   | $8$ | $Q_8$ | no | no | $1$ |
   | $9$ | $\mathbb{Z}_9$ | yes | yes | $0$ |
   | $9$ | $\mathbb{Z}_3 \times \mathbb{Z}_3$ | yes | no | $0$ |
   | $10$ | $\mathbb{Z}_{10}$ | yes | yes | $1$ |
   | $10$ | $D_5$ | no | no | $5$ |
   | $11$ | $\mathbb{Z}_{11}$ | yes | yes | $0$ |

3. (Pairwise non-isomorphic) Two different groups in rows with the same $n$ differ in at least one of: being abelian, being cyclic, the number of elements of order $2$; and they are not isomorphic.
4. (Classification) If $G$ is a finite group with $|G| = n$, then $G$ is isomorphic to exactly one of the groups in the rows of the table with this $n$.
5. (Number of types) Hence, grouping the groups with $n$ elements into isomorphism classes gives, for $n = 1, 2, \dots, 11$ in turn, $1, 1, 1, 2, 1, 2, 1, 5, 2, 2, 1$ classes.
6. (Nonabelian groups) There is a nonabelian group with $n$ elements if and only if $n$ is one of $6$, $8$, $10$. That is, if $n$ is one of $1, 2, 3, 4, 5, 7, 9, 11$, then every group with $n$ elements is abelian. A nonabelian group $G$ with $n$ elements satisfies $G \cong D_3$ if $n = 6$, is isomorphic to exactly one of $D_4$ and $Q_8$ if $n = 8$, and satisfies $G \cong D_5$ if $n = 10$.
:::

## 직관

새의 도감을 생각해 봅시다. 도감에 실린 종마다 "부리의 색, 날개의 무늬, 우는 소리" 같은 몇 가지 특징이 적혀 있고, 같은 지역에 사는 종끼리는 그 특징 가운데 적어도 하나가 다릅니다. 그러면 본 새의 특징 몇 가지를 확인하는 것만으로 그 새의 종을 하나로 정할 수 있습니다. 이 정리의 표가 원소가 $11$개 이하인 군의 도감입니다. 종은 동형인 군의 무리이고, 지역은 원소의 개수 $n$, 특징은 "아벨군인가, 순환군인가, 위수가 $2$인 원소는 몇 개인가"의 세 가지입니다. (4)가 모든 군이 도감의 어느 종이라는 것을, (3)이 같은 지역의 종끼리 특징으로 구별된다는 것을 말합니다.

도감을 채우는 일은 대부분 앞 단원에서 끝났습니다. 아벨군은 4단원의 [[classification-of-finite-abelian-groups|유한 아벨군의 분류]]가 모두 적어 두었고, 원소가 $11$개 이하인 아벨군이 아닌 군은 원소의 개수가 $6$, $8$, $10$일 때만 생깁니다. 원소가 $1$개이거나 소수 개이면 순환군이고, $4 = 2^2$, $9 = 3^2$개이면 위수 $p^2$인 군이라 아벨군이기 때문입니다. 남는 $6 = 2 \cdot 3$, $10 = 2 \cdot 5$는 [[groups-of-order-2p|위수 2p인 군]]이, $8$은 [[nonabelian-groups-of-order-8|원소가 8개인 아벨군이 아닌 군]]이 맡습니다.

위수가 $2$인 원소의 개수는 동형사상이 바꾸지 않는 수라서 특징으로 쓸 수 있습니다. 동형사상은 $x^2 = e$인지와 $x = e$인지를 그대로 옮기기 때문입니다. 다만 이 수 하나로 모든 군이 갈리지는 않습니다. $\mathbb{Z}_8$과 $Q_8$은 둘 다 그런 원소가 하나이고, $\mathbb{Z}_9$와 $\mathbb{Z}_3 \times \mathbb{Z}_3$은 둘 다 하나도 없습니다. 그래서 표에는 세 가지 특징을 함께 적습니다.

## 증명

:::idea
(1)은 위수의 정의와 동형사상의 성질로, (2)는 각 군에 대한 앞 항목의 진술로 계산한다. (3)은 세 특징이 동형사상으로 보존된다는 것에서, (4)는 아벨군이면 유한 아벨군의 분류로, 아벨군이 아니면 원소의 개수가 $6$, $8$, $10$임을 보인 뒤 위수 $2p$인 군과 원소가 $8$개인 아벨군이 아닌 군의 분류로 얻는다.
:::

:::hint
원소의 개수가 $1$, 소수, $p^2$인 군이 아벨군이라는 것은 각각 어느 항목의 어느 번호에서 나올까요?
:::

:::hint
$G$가 $H$와도 $K$와도 동형이면 $H \cong K$입니다([[group-isomorphism|군의 동형]]의 (2)). 그래서 "정확히 하나"는 (3)에서 나옵니다.
:::

:::proof
아래에서 "동형의 ($k$)"는 [[group-isomorphism|군의 동형]]의 ($k$), "위수의 ($k$)"는 [[order-of-an-element|원소의 위수]]의 ($k$), "순환의 ($k$)"는 [[cyclic-subgroup|순환 부분군]]의 ($k$), "꼬임의 ($k$)"는 [[torsion-subsets-of-abelian-groups|아벨군의 m-꼬임 부분군과 m제곱 부분군]]의 ($k$), "직곱의 ($k$)"는 [[external-direct-product|두 군의 직곱]]의 ($k$), "여러 직곱의 ($k$)"는 [[finite-direct-product|여러 군의 직곱]]의 ($k$), "이면체군의 ($k$)"는 [[dihedral-group|이면체군]]의 ($k$), "사원수군의 ($k$)"는 [[quaternion-group|사원수군]]의 ($k$)이다. 먼저 작은 수에 관한 사실 셋을 둔다.

- (가) 자연수 $d$가 $d \mid 2$이면 $d = 1$이거나 $d = 2$이다. [[prime-number|소수]]의 진술에 의해 $1 \le d \le 2$이고, $d \ne 1$이면 $1 < d$이므로 소수 항목의 (Z1)에 의해 $2 \le d$이기 때문이다.
- (나) 자연수 $m$에 대하여 $\gcd(2, m)$은 $m$이 짝수이면 $2$, 홀수이면 $1$이다. [[greatest-common-divisor|최대공약수]]는 $2$와 $m$의 양의 공약수 가운데 가장 큰 것이고, (가)에 의해 $2$의 양의 약수는 $1$과 $2$이다. $1$은 $m$의 양의 약수이다. $2$가 $m$의 약수인 것은 정확히 $m = 2c$인 정수 $c$가 있을 때, 곧 [[even-and-odd|짝수와 홀수]]의 정의에 의해 $m$이 짝수일 때이고, 같은 항목에 의해 홀수는 짝수가 아니다. 또 자연수 $a$에 대하여 $\gcd(a, a) = a$이다($a$는 $a$의 양의 약수이고 소수의 진술에 의해 $a$의 양의 약수는 $a$ 이하이다). 특히 $\gcd(2, 4) = 2$이다($2 \mid 4$이고 $2$의 양의 약수는 $2$ 이하).
- (다) $2$, $3$, $5$, $7$, $11$은 소수이다. 각 수 $p$의 양의 약수 $d$는 소수의 진술에 의해 $1 \le d \le p$이고, $1 < d < p$인 정수 $d$를 차례로 넣으면 $p = dc$인 정수 $c$가 없다($d$의 배수 $dc$가 $p$를 건너뛴다. 예를 들어 $p = 7$, $d = 2$이면 $2 \cdot 3 = 6 < 7 < 8 = 2 \cdot 4$이다). 따라서 양의 약수는 $1$과 $p$뿐이다.

**(1)** *위수가 $2$일 조건.* $x$의 위수가 유한하고 $\operatorname{ord}(x) = 2$이면, 위수의 정의에 의해 $x^2 = e$이다. $x = e$이면 위수의 (1)에 의해 $\operatorname{ord}(x) = 1 \ne 2$이므로 $x \ne e$이다. 거꾸로 $x \ne e$이고 $x^2 = e$이면 $2$가 $x^2 = e$인 자연수이므로 $x$의 위수는 유한하고, 위수의 (2)에 의해 $\operatorname{ord}(x) \mid 2$이다. (가)에 의해 $\operatorname{ord}(x)$는 $1$이나 $2$인데, $1$이면 위수의 (1)에 의해 $x = e$가 되어 가정과 어긋나므로 $\operatorname{ord}(x) = 2$이다.

*동형인 군.* $\varphi : G \to G'$이 동형사상이고 $e'$이 $G'$의 항등원이라 하자. $A = \{x \in G : \operatorname{ord}(x) = 2\}$, $A' = \{y \in G' : \operatorname{ord}(y) = 2\}$로 두자. $G$, $G'$은 유한군이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $A$, $A'$은 유한집합이다. $x \in G$에 대하여 동형의 (3)의 (v)를 $n = 2$에 쓰면 $x^2 = e$인 것은 정확히 $\varphi(x)^2 = e'$일 때이고, $n = 1$에 쓰면 ([[power-in-a-group|군의 거듭제곱]]에 의해 $x^1 = x$이므로) $x = e$인 것은 정확히 $\varphi(x) = e'$일 때이다. 위의 조건에 의해 $x \in A$인 것은 정확히 $\varphi(x) \in A'$일 때이다. 따라서 $\varphi(A) \subseteq A'$이고, $y \in A'$이면 $\varphi$가 전사이므로 $y = \varphi(x)$인 $x \in G$가 있고 그 $x$는 $A$에 들므로 $A' \subseteq \varphi(A)$이다. 곧 $\varphi(A) = A'$이다. $\varphi$는 단사이므로 $A$ 위에서 단사이고, [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 $|A'| = |\varphi(A)| = |A|$이다.

*아벨군.* $G$가 유한 아벨군이면 꼬임의 정의에 의해 $T_2(G) = \{x \in G : x^2 = e\}$이고 $e \in T_2(G)$이다. 위의 조건에 의해 $A = T_2(G) - \{e\}$이고, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $|A| = |T_2(G)| - 1$이다.

**(2)** *$\mathbb{Z}_m$($m = 1, \dots, 11$).* [[number-groups|수로 이루어진 군]]의 (4)에 의해 $\mathbb{Z}_m$은 아벨군이고 유한군이며 $|\mathbb{Z}_m| = m$이다. 순환의 (5)와 (6)에 의해 $\mathbb{Z}_m = \langle [1] \rangle$은 순환군이다. 꼬임의 (6)을 생성원 $[1]$, 지수 $2$에 쓰면 $T_2(\mathbb{Z}_m)$은 원소가 $\gcd(2, m)$개이고, (나)에 의해 그 수는 $m$이 짝수이면 $2$, 홀수이면 $1$이다. (1)에 의해 위수가 $2$인 원소는 $m = 2, 4, 6, 8, 10$에서 $1$개, $m = 1, 3, 5, 7, 9, 11$에서 $0$개이다.

*$\mathbb{Z}_2 \times \mathbb{Z}_2$, $\mathbb{Z}_2 \times \mathbb{Z}_4$, $\mathbb{Z}_3 \times \mathbb{Z}_3$.* 직곱의 (7)에 의해 아벨군이고, 직곱의 (3)에 의해 원소가 $2 \cdot 2 = 4$, $2 \cdot 4 = 8$, $3 \cdot 3 = 9$개이다. (나)에 의해 $\gcd(2, 2) = 2$, $\gcd(2, 4) = 2$, $\gcd(3, 3) = 3$이 모두 $1$이 아니므로 [[direct-product-of-cyclic-groups|순환군의 직곱]]의 (3)의 (i)과 (iii)의 동치에 의해 셋 다 순환군이 아니다. 꼬임의 (5)에 의해 $T_2(\mathbb{Z}_a \times \mathbb{Z}_b) = T_2(\mathbb{Z}_a) \times T_2(\mathbb{Z}_b)$이고, 꼬임의 (1)에 의해 $T_2(\mathbb{Z}_a)$, $T_2(\mathbb{Z}_b)$는 군이므로 직곱의 (3)에 의해 이 집합의 원소의 개수는 $\gcd(2, a) \cdot \gcd(2, b)$이다. 그 값은 차례로 $2 \cdot 2 = 4$, $2 \cdot 2 = 4$, $1 \cdot 1 = 1$이고, (1)에 의해 위수가 $2$인 원소는 $3$, $3$, $0$개이다.

*$\Pi = \mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$.* 여러 직곱의 (1)에 의해 아벨군이고, (5)에 의해 원소가 $2 \cdot 2 \cdot 2 = 8$개이다([[finite-products-in-a-commutative-ring|가환환의 유한 곱]]). 위에서 $|T_2(\mathbb{Z}_2)| = 2$이므로 꼬임의 (7)에 의해 $|T_2(\Pi)| = 2 \cdot 2 \cdot 2 = 8 = |\Pi|$이고, $T_2(\Pi) \subseteq \Pi$이므로 유한집합의 부분집합의 (2)에 의해 $T_2(\Pi) = \Pi$이다. (1)에 의해 위수가 $2$인 원소는 $7$개이다. 또 모든 $x \in \Pi$에서 $x \in T_2(\Pi)$, 곧 $2 \cdot x = 0$이므로 위수의 (2)에 의해 $\operatorname{ord}(x) \mid 2$이고 (가)에 의해 $\operatorname{ord}(x) \le 2 < 8$이다. [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (4)에 의해 $\Pi$는 순환군이 아니다.

*$D_3$, $D_4$, $D_5$.* 이면체군의 (4)에 의해 원소가 $6$, $8$, $10$개이고, (7)에 의해 아벨군이 아니며, 순환의 (7)에 의해 순환군이 아니다. 이면체군의 (6)에 의해 위수가 $2$인 원소는 $3$, $5$가 홀수이므로 $D_3$에서 $3$개, $D_5$에서 $5$개이고, $4 = 2 \cdot 2$이므로 $D_4$에서 $4 + 1 = 5$개이다.

*$Q_8$.* 사원수군의 (3)에 의해 원소가 $8$개이고, (5)에 의해 아벨군이 아니며, 순환의 (7)에 의해 순환군이 아니다. 사원수군의 (4)에 의해 위수가 $2$인 원소는 $a^2$ 하나이다.

**(3)** (2)의 표에서 같은 $n$의 줄의 군들을 (아벨군, 순환군, 위수가 $2$인 원소의 개수)로 적으면 $n = 4$에서 (예, 예, $1$), (예, 아님, $3$), $n = 6$에서 (예, 예, $1$), (아님, 아님, $3$), $n = 8$에서 (예, 예, $1$), (예, 아님, $3$), (예, 아님, $7$), (아님, 아님, $5$), (아님, 아님, $1$), $n = 9$에서 (예, 예, $0$), (예, 아님, $0$), $n = 10$에서 (예, 예, $1$), (아님, 아님, $5$)이고, 나머지 $n$의 줄에는 군이 하나뿐이다. 같은 줄의 서로 다른 두 군의 세 짝은 적어도 한 자리가 다르다. 두 군 $H$, $K$가 동형이라면 동형의 (3)의 (i)과 (ii)에 의해 아벨군인지와 순환군인지가 같고, (1)에 의해 위수가 $2$인 원소의 개수가 같아야 한다. 따라서 같은 줄의 서로 다른 두 군은 동형이 아니다.

**(4)** *있다.* $G$가 유한군이고 $|G| = n$이라 하자.

$G$가 아벨군이면 [[classification-of-finite-abelian-groups|유한 아벨군의 분류]]의 (5)에 의해 $G$는 그 항목의 표에서 $n$의 줄에 있는 군 가운데 하나와 동형이다. 그 줄의 군들은 이 항목의 표에서 $n$의 줄에 있는 아벨군과 같다($n = 1$이면 $\mathbb{Z}_1$, $n = 2, 3, 5, 6, 7, 10, 11$이면 $\mathbb{Z}_n$, $n = 4$이면 $\mathbb{Z}_4$와 $\mathbb{Z}_2 \times \mathbb{Z}_2$, $n = 8$이면 $\mathbb{Z}_8$, $\mathbb{Z}_2 \times \mathbb{Z}_4$, $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$, $n = 9$이면 $\mathbb{Z}_9$와 $\mathbb{Z}_3 \times \mathbb{Z}_3$).

$G$가 아벨군이 아니라고 하자. 먼저 $n$이 $6$, $8$, $10$ 가운데 하나임을 보인다.
- $n = 1$이면 $G = \{e\}$이고, $a, b \in G$이면 $a = b = e$이므로 $ab = ba$이다. 곧 $G$는 아벨군이다.
- $n$이 $2$, $3$, $5$, $7$, $11$ 가운데 하나이면 (다)에 의해 $n$은 소수이고, [[order-divides-group-order|원소의 위수와 군의 위수]]의 (3)에 의해 $G$는 순환군이며, 순환의 (6)에 의해 아벨군이다.
- $n = 4 = 2^2$이거나 $n = 9 = 3^2$이면([[prime-power-divisors|소수의 거듭제곱과 그 약수]]) (다)에 의해 $2$, $3$은 소수이므로 [[group-of-order-p-squared|위수 p²인 군]]의 (1)에 의해 $G$는 아벨군이다.

어느 경우든 $G$가 아벨군이 아니라는 가정과 어긋나므로 $n$은 $6$, $8$, $10$ 가운데 하나이다. $n = 6 = 2 \cdot 3$, $n = 10 = 2 \cdot 5$이면 (다)에 의해 $3$, $5$는 홀수인 소수이므로 [[groups-of-order-2p|위수 2p인 군]]의 (3)에 의해 $G$는 $\mathbb{Z}_{2p}$와 $D_p$ 가운데 하나와 동형이고, $G$가 아벨군인 것은 정확히 $G \cong \mathbb{Z}_{2p}$일 때이므로 $G \cong D_p$이다($p = 3, 5$). $n = 8$이면 [[nonabelian-groups-of-order-8|원소가 8개인 아벨군이 아닌 군]]의 (4)에 의해 $G$는 $D_4$와 $Q_8$ 가운데 하나와 동형이다. 어느 경우든 $G$는 표의 $n$의 줄에 있는 군과 동형이다.

*하나뿐이다.* $G \cong H$이고 $G \cong K$이며 $H$, $K$가 $n$의 줄의 서로 다른 군이라면, 동형의 (2)의 대칭과 추이에 의해 $H \cong K$가 되어 (3)과 어긋난다.

**(5)** (4)에 의해 원소가 $n$개인 군은 $n$의 줄의 군 가운데 정확히 하나와 동형이고, (2)에 의해 그 줄의 군은 모두 원소가 $n$개이며, (3)에 의해 서로 동형이 아니다. 표의 줄의 수를 $n$마다 세면 $1, 1, 1, 2, 1, 2, 1, 5, 2, 2, 1$이다.

**(6)** (4)의 증명에서 $n$이 $6$, $8$, $10$이 아니면 원소가 $n$개인 군은 모두 아벨군임을 보였다. $n = 6$, $8$, $10$이면 (2)에 의해 $D_3$, $D_4$, $D_5$가 원소가 $n$개이고 아벨군이 아닌 군이다. 끝으로 $G$가 원소가 $n$개이고 아벨군이 아니면 (4)에 의해 $G$는 $n$의 줄의 군 가운데 정확히 하나와 동형이고, 동형의 (3)의 (i)에 의해 그 군도 아벨군이 아니다. (2)의 표에서 $n = 6$, $8$, $10$의 줄의 아벨군이 아닌 군은 차례로 $D_3$, $D_4$와 $Q_8$, $D_5$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$S_4$를 $V$로 나눈 몫군]
[[solvable-group-examples|가해군의 예]]의 (3)에 의해 $V = \{i, (1\ 2)(3\ 4), (1\ 3)(2\ 4), (1\ 4)(2\ 3)\}$은 $S_4$의 정규부분군이고, 네 원소는 $1$을 서로 다른 수 $1$, $2$, $3$, $4$로 보내므로 서로 다릅니다. [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (3)에 의해 $|S_4| = 4! = 24$이고([[factorial|계승]]), [[quotient-group|몫군]]의 (5)에 의해 $24 = |S_4/V| \cdot 4$이므로 몫군 $S_4/V$는 원소가 $6$개입니다.

이 몫군은 아벨군이 아닙니다. 오른쪽 것을 먼저 적용하는 합성으로 계산하면 $(1\ 2)(1\ 3) = (1\ 3\ 2)$이고 $(1\ 3)(1\ 2) = (1\ 2\ 3)$이며, $(1\ 3\ 2)(1\ 3\ 2) = (1\ 2\ 3)$이므로 $(1\ 2\ 3)^{-1} = (1\ 3\ 2)$입니다. 몫군의 (2)에 의해 $((1\ 2)V)((1\ 3)V) = (1\ 3\ 2)V$, $((1\ 3)V)((1\ 2)V) = (1\ 2\ 3)V$인데, [[left-coset|잉여류]]의 (3)에 의해 두 잉여류가 같은 것은 정확히 $(1\ 2\ 3)^{-1}(1\ 3\ 2) = (1\ 2\ 3)$이 $V$에 들 때이고, $(1\ 2\ 3)$은 $1$을 $2$로, $2$를 $3$으로 보내므로 $V$의 어느 원소와도 다릅니다. 따라서 (6)에 의해 $S_4/V \cong D_3$이고, [[recognizing-dihedral-group|이면체군의 판정]]의 (5)의 $S_3 \cong D_3$과 [[group-isomorphism|군의 동형]]의 (2)를 이으면 $S_4/V \cong S_3$입니다. 몫군의 원소를 하나하나 짝짓지 않고도 "원소의 개수와 아벨군인지"만으로 정해졌습니다.
:::

:::counterexample[$\mathbb{Z}_9$와 $\mathbb{Z}_3 \times \mathbb{Z}_3$]
두 군은 원소가 $9$개이고, (2)의 표에 의해 둘 다 아벨군이며 위수가 $2$인 원소가 하나도 없습니다. 그래도 (3)에 의해 동형이 아닙니다. $\mathbb{Z}_9$는 순환군이고 $\mathbb{Z}_3 \times \mathbb{Z}_3$은 순환군이 아니기 때문입니다. 그래서 "아벨군인지"와 "위수가 $2$인 원소의 개수" 두 특징만으로는 $n = 9$의 줄을 가를 수 없고, 표에 "순환군인지"를 함께 적었습니다. 위수가 $3$인 원소를 세어도 갈립니다. [[torsion-subsets-of-abelian-groups|아벨군의 m-꼬임 부분군과 m제곱 부분군]]의 (6)과 (5)에 의해 $T_3(\mathbb{Z}_9)$는 원소가 $\gcd(3, 9) = 3$개, $T_3(\mathbb{Z}_3 \times \mathbb{Z}_3)$은 $3 \cdot 3 = 9$개이므로, 항등원을 빼면 $x$를 세 번 더해 $0$이 되는 $0$이 아닌 원소는 각각 $2$개와 $8$개입니다.
:::

## 역사와 맥락

Judson 은 15.5절에서 유한군론의 주된 목표가 유한군을 동형인 것끼리 모두 분류하는 것이며, 위수가 $60$ 이하인 군으로 좁혀도 매우 어렵다고 적고, 그 분류를 과제로 남깁니다. 같은 절의 표 15.21 은 위수 $60$ 이하의 군의 개수를 일부만 적고 나머지 칸을 물음표로 비워 둡니다. 위수 $1$부터 $11$까지의 칸은 모두 물음표이고, 이 정리가 그 칸을 채웁니다. 출처의 표에 따르면 원소가 $12$개인 군은 다섯 가지입니다. 이 강의는 위수 $12$를 다루지 않고, 강의 "군론 3"이 원소가 $12$개인 군을 분류합니다.

## 확인 질문

:::check[원소가 $6$개인 군에서 위수가 $2$인 원소가 하나뿐이면 그 군은 무엇과 동형인가?]
$\mathbb{Z}_6$입니다. (4)에 의해 그 군 $G$는 $\mathbb{Z}_6$과 $D_3$ 가운데 정확히 하나와 동형입니다. $G \cong D_3$이면 (1)에 의해 $G$의 위수가 $2$인 원소의 개수는 $D_3$의 것, 곧 (2)의 표에 의해 $3$이어야 하는데 $1$이므로 그럴 수 없습니다. 따라서 $G \cong \mathbb{Z}_6$이고, 특히 $G$는 순환군입니다.
:::

:::check[$1 \le n \le 11$인 $n$ 가운데, 원소가 $n$개인 군이 모두 순환군인 것은 어느 $n$인가?]
$n = 1, 2, 3, 5, 7, 11$입니다. 이 $n$의 줄에는 $\mathbb{Z}_n$ 하나뿐이므로 (4)에 의해 원소가 $n$개인 군은 $\mathbb{Z}_n$과 동형이고, (2)의 표에서 $\mathbb{Z}_n$은 순환군이므로 [[group-isomorphism|군의 동형]]의 (3)의 (ii)에 의해 그 군도 순환군입니다. 나머지 $n = 4, 6, 8, 9, 10$에서는 표의 줄에 순환군이 아닌 $\mathbb{Z}_2 \times \mathbb{Z}_2$, $D_3$, $\mathbb{Z}_2 \times \mathbb{Z}_4$, $\mathbb{Z}_3 \times \mathbb{Z}_3$, $D_5$가 있습니다.
:::
