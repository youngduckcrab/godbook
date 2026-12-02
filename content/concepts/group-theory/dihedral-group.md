---
title: 이면체군
title_en: Dihedral Group
aliases: [D_n, 정이면체군, dihedral group, 회전과 반사]
kind: theorem
field: group-theory
msc: ["20"]
level: undergrad
summary: "n ≥ 3 일 때 법 n의 정수 위의 치환 가운데 [c]를 [c + k]로 보내는 것(회전)과 [k − c]로 보내는 것(반사) 전체 D_n은 원소가 2n개인 아벨군이 아닌 군이다. 회전 r의 위수는 n, 반사의 위수는 2이고 srs⁻¹ = r⁻¹이며, D_n은 S_n의 부분군과 동형이다."
requires: [set, function, injective-surjective-bijective, inverse-function, bijective-iff-inverse-is-a-function, finite-set, number-of-elements-is-unique, disjoint-union-count, even-and-odd, prime-number, well-ordering-principle, integer-cancellation, divisibility, greatest-common-divisor, congruence-modulo-n, equivalence-classes-equal-iff-related, integers-modulo-n, group, group-basic-properties, subgroup, subgroup-criteria, symmetric-group, number-groups, power-in-a-group, laws-of-exponents, group-homomorphism, group-isomorphism, cyclic-subgroup, order-of-an-element, order-of-cyclic-subgroup, order-of-a-power, left-coset, cycle-permutation, cayley-theorem]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "5.2절 Dihedral Groups, D_n 의 정의(p.65), Theorem 5.20, Theorem 5.21 과 그 증명(p.66–67), Figure 5.22(p.67), Figure 5.23 과 Example 5.24, 각주 5(p.68); 5.1절 Remark 5.3(p.60); 5.4절 Exercises, 연습문제 14, 19(p.72), 37(p.73); 4.5절 Exercises, 연습문제 6(p.56); 9.4절 Exercises, 연습문제 12, 14(p.122), 30(p.123); 14.1절 Example 14.2(p.168); 14.3절 A Geometric Example(p.174); 6.5절 Exercises, 연습문제 5 (f)(p.79); 10.4절 Exercises, 연습문제 1 (c)(p.130)와 그 힌트(p.326)"
    checked: original
    note: "출처는 n = 3, 4, … 에 대하여 D_n 을 정 n 각형의 강체 운동(rigid motion) 전체의 군으로 정의하고(p.65), 꼭짓점 1 을 보낼 곳이 n 가지, 꼭짓점 2 를 보낼 곳이 두 가지라는 셈으로 Theorem 5.20 'D_n 은 위수가 2n 인 S_n 의 부분군'을 얻으며(p.65–66), Theorem 5.21 에서 D_n 이 위수 n 인 r 와 위수 2 인 s 의 곱 전체이고 srs = r⁻¹ 이라 하고 D_n = {1, r, …, r^{n−1}, s, rs, …, r^{n−1}s} 를 적는다(p.66–67). 강체 운동은 3.1절(p.31)의 '도형의 대칭을 보존하는 평면에서 평면으로의 사상'이고, 5.2절의 셈(p.65)과 증명(p.67)은 '강체 운동은 두 꼭짓점의 상으로 정해진다'를 증명 없이 쓰며 2n 개가 서로 다르다는 것을 따로 보이지 않고, srs = r⁻¹ 은 연습문제로 둔다(p.67). 이 항목은 기하를 쓰지 않고 D_n 을 법 n 의 정수 위의 치환 가운데 [c] 를 [c + k] 로 보내는 것과 [k − c] 로 보내는 것 전체로 정의해 그 성질을 모두 증명한다. 같은 두 꼴의 사상은 출처 연습문제 9.4.14(p.122, 성분이 ℤ_n 인 행렬 (±1 k; 0 1) 전체가 D_n 과 동형인 군)의 행렬이 ℤ_n 에 일으키는 사상이다. 이름 '회전'(rotations)과 '반사'(reflections)는 출처 p.66 의 것이다. (5)의 srs⁻¹ = r⁻¹, r^k s = sr^{−k} 와 r^k 의 위수는 출처 연습문제 5.4.37 (a)(b)(c)(p.73, 위수를 n/gcd(k, n) 으로 적는다)이고, 이 사이트는 나눗셈 기호 대신 n = d·n′ 으로 쓴다. (7)은 연습문제 5.4.19(p.72)이다. (8)은 Theorem 5.20 의 'S_n 의 부분군'과 연습문제 9.4.30(p.123, D_n 은 S_n 의 부분군과 동형)에 해당하고, (8)의 Φ_h(r) = (1 2 ⋯ n) 은 출처 Example 5.24(p.68)의 r = (1 2 3 4) 와 같은 꼴이다. n = 4 이면 Φ_h(D_4) 는 출처 14.1절 Example 14.2(p.168)가 적는 여덟 치환 (1), (1 3), (2 4), (1 4 3 2), (1 2 3 4), (1 2)(3 4), (1 4)(2 3), (1 3)(2 4) 의 집합과 같고, Φ_h(s) = (1 3) 은 출처 Example 5.24 의 s₂ 이며, 출처의 s = s₁ 은 꼭짓점 1 을 고정한다(p.67). (6)의 위수가 2 인 원소는 연습문제 4.5.6(p.56, D_4 의 모든 원소의 위수)과 같은 대상을 다룬다. 같은 여덟 치환은 14.3절의 'A Geometric Example'(p.174)이 정사각형의 대칭군 D_4 로 다시 적고, 연습문제 6.5.5 (f)(p.79)와 10.4.1 (c)(p.130)는 S_4 의 부분군 D_4 의 잉여류와 정규성을 묻는다(10.4.1 의 힌트 p.326 은 '(c) D4 is not normal in S4'). 출처 5.2절은 D_n 을 n = 3, 4, … 에 대하여 정의한다(p.65 'For n = 3, 4, …'). 한편 출처 12.2절의 Theorem 12.20(p.152)은 벽지군의 점군이 n = 1, 2, 3, 4, 6 에 대한 Z_n 이나 D_n 과 동형이라 하고, Table 12.22(p.153)에는 점군 D_1, D_2 가 나온다. 이 항목은 n = 1, 2 의 기호 D_n 을 쓰지 않는다((9)). 출처의 문장에서 원문으로 확인한 어긋남: (가) 출처는 'n 개의 반사를 s₁, …, s_n 으로, s_k 는 꼭짓점 k 를 고정하는 반사'로 이름 붙이고 n 이 짝수이면 s₁ = s_{n/2+1}, …, s_{n/2} = s_n 이라 적는데(p.67), 그러면 서로 다른 것은 n/2 개뿐이고 나머지 n/2 개의 반사는 어느 꼭짓점도 고정하지 않는다(예시 'D₆의 반사 여섯 개'). Figure 5.23(p.68)은 꼭짓점을 지나는 축의 반사만 그리고, 그 오른쪽 오각형에는 꼭짓점 이름 '6'이 적혀 있다(PDF 그림으로 확인). (나) 각주 5(p.68)는 '군의 원소를 왼쪽에서 오른쪽으로 곱한다'고 하지만 Remark 5.3(p.60)은 치환을 오른쪽에서 왼쪽으로 곱한다고 정했고, Example 5.24 의 rs₁ = (1 2)(3 4)(p.68)는 오른쪽에서 왼쪽으로 계산한 값이다(왼쪽에서 오른쪽으로 계산하면 (1 4)(2 3) 이다). 이 사이트의 곱은 symmetric-group (1)의 합성, 곧 오른쪽 것을 먼저 적용하는 곱이다. (다) 출처의 r 는 꼭짓점 1 을 2 로 보내는 회전이므로(Figure 5.22) 꼭짓점 1 을 k 로 보내는 회전은 r^{k−1} 이다. 출처의 증명은 이것을 'the first vertex by the vertex k … then t = r^k'(p.67)라 적는다. 예시 'D₆의 반사 여섯 개'는 출처 Figure 5.23(p.68)의 육각형과 같은 대상이다. 반례 'D₄에서 rs와 sr'의 두 치환 (1 4)(2 3), (1 2)(3 4) 는 출처 Example 5.24(p.68)의 r³s₁, rs₁ 과 같은 두 원소이고, 14.1절 Example 14.2(p.168)의 D_4 의 원소 목록에도 있다. 확인 질문 '$D_{12}$에서 위수가 $4$인 원소는 몇 개인가?'는 연습문제 5.4.37 (c)의 위수 공식을 쓰는 물음이고, 연습문제 9.4.12(p.122, S_4 와 D_12 는 동형이 아니다)와 같은 군 D_12 를 다룬다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(D₄ 의 위수 2 원소 셈, 짝수 n 의 반사 이름, 틀린 부정 주장 넷을 자기 검토가 고침). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$n \ge 3$인 자연수 $n$에 대하여, $\mathbb{Z}_n$과 그 덧셈, $[c]$는 [[integers-modulo-n|법 n의 정수]]의 것이고, $(\mathbb{Z}_n, +)$는 [[number-groups|수로 이루어진 군]]의 (4)의 군이며 그 항목의 덧셈 표기를 쓴다. $S_{\mathbb{Z}_n}$은 집합 $\mathbb{Z}_n$ 위의 [[symmetric-group|대칭군]]이고, 그 곱은 합성(오른쪽 것을 먼저 적용한다)이며 항등원은 항등치환 $e = i_{\mathbb{Z}_n}$이다. 거듭제곱, 순환 부분군 $\langle a \rangle$, 위수 $\operatorname{ord}$은 [[power-in-a-group|군의 거듭제곱]], [[cyclic-subgroup|순환 부분군]], [[order-of-an-element|원소의 위수]]의 것이고, 따로 밝히지 않으면 군 $S_{\mathbb{Z}_n}$에서 계산한다.

함수 $r, s : \mathbb{Z}_n \to \mathbb{Z}_n$을 모든 $x \in \mathbb{Z}_n$에서 $r(x) = x + [1]$, $s(x) = -x$로 정한다. $S_{\mathbb{Z}_n}$의 원소 $f$ 가운데 다음 둘 중 하나가 성립하는 것 전체의 집합을 $D_n$으로 쓴다.

- 어떤 정수 $k$가 있어 모든 정수 $c$에서 $f([c]) = [c + k]$이다.
- 어떤 정수 $k$가 있어 모든 정수 $c$에서 $f([c]) = [k - c]$이다.

다음이 성립한다.

1. ($\mathbb{Z}_n$의 계산) $\mathbb{Z}_n$의 모든 원소는 어떤 정수 $c$에 대한 $[c]$이다. 정수 $a$, $b$에서 $[a] + [b] = [a + b]$, $-[a] = [-a]$, $[a] - [b] = [a - b]$이고, $[a] = [b]$인 것은 정확히 $a \equiv b \pmod n$일 때이다. $n \ge 3$이므로 $[2] \ne [0]$이고 $[1] \ne [-1]$이다.
2. (원소) $r, s \in D_n$이다. 모든 정수 $k$와 모든 정수 $c$에서
   $$\begin{aligned} r^k([c]) &= [c + k], \\ (r^k s)([c]) &= [k - c] \end{aligned}$$
   이다. $f \in D_n$이 모든 정수 $c$에서 $f([c]) = [c + k]$이면 $f = r^k$이고, 모든 정수 $c$에서 $f([c]) = [k - c]$이면 $f = r^k s$이다. 따라서
   $$\begin{aligned} D_n = &\{r^k : k \in \mathbb{Z}\} \\ &\cup \{r^k s : k \in \mathbb{Z}\} \end{aligned}$$
   이다. $r^k$ 꼴의 원소를 $D_n$의 **회전**(rotation), $r^k s$ 꼴의 원소를 $D_n$의 **반사**(reflection)라 한다. 이 두 이름은 $D_n$의 원소에만 쓰고, 내적공간의 반사(선형대수 3 강의)와는 다른 대상이다.
3. (곱과 같음) 모든 정수 $k$, $l$에서
   $$\begin{aligned} r^k r^l &= r^{k+l}, \\ r^k (r^l s) &= r^{k+l} s, \\ (r^k s) r^l &= r^{k-l} s, \\ (r^k s)(r^l s) &= r^{k-l} \end{aligned}$$
   이다. $r^k = r^l$인 것과 $r^k s = r^l s$인 것은 각각 정확히 $k \equiv l \pmod n$일 때이고, $r^k \ne r^l s$이다. 곧 회전이면서 반사인 원소는 없다.
4. (이면체군) $D_n$은 $S_{\mathbb{Z}_n}$의 [[subgroup|부분군]]이다. 이 군을 $n$번째 **이면체군**(dihedral group)이라 한다. 모든 정수 $k$에서 $(r^k)^{-1} = r^{-k}$이고 $(r^k s)^{-1} = r^k s$이다. 회전 전체의 집합은 $\langle r \rangle = \{r^k : 0 \le k \le n - 1\}$이고, 반사 전체의 집합은 [[left-coset|오른쪽 잉여류]] $\langle r \rangle s = \{r^k s : 0 \le k \le n - 1\}$이다. 여기에 적은 $2n$개의 원소 $r^0, r^1, \dots, r^{n-1}$, $r^0 s, r^1 s, \dots, r^{n-1} s$는 서로 다르다. 따라서 $D_n$은 유한군이고 $|\langle r \rangle| = |\langle r \rangle s| = n$, $|D_n| = 2n$이다.
5. (위수와 관계식) $\operatorname{ord}(r) = n$이다. 정수 $k$에 대하여 $d = \gcd(k, n)$, $n = d \cdot n'$이면 $\operatorname{ord}(r^k) = n'$이고, $r^k = e$인 것은 정확히 $n \mid k$일 때이다. 모든 반사의 위수는 $2$이고, 특히 $s^2 = e$, $\operatorname{ord}(s) = 2$이다. 또 $srs^{-1} = r^{-1}$이고, 모든 정수 $k$에서 $sr^k = r^{-k}s$, $r^k s = sr^{-k}$이다.
6. (위수가 $2$인 원소) $n$이 홀수이면 $D_n$에서 위수가 $2$인 원소는 정확히 $n$개의 반사이다. $n = 2q$인 정수 $q$가 있으면 $D_n$에서 위수가 $2$인 원소는 정확히 $n$개의 반사와 $r^q$이고, 그 개수는 $n + 1$이다.
7. (아벨군이 아니다) $rs \ne sr$이다. 따라서 $D_n$은 아벨군이 아니다.
8. (꼭짓점 번호로 옮기기) 각 $i \in \{1, \dots, n\}$에 $[i]$를 대응시키는 함수 $h : \{1, \dots, n\} \to \mathbb{Z}_n$은 전단사이다. [[cayley-theorem|케일리 정리]]의 (3)을 군 $(\mathbb{Z}_n, +)$와 이 $h$에 쓴 동형사상 $\Phi_h : S_{\mathbb{Z}_n} \to S_n$에 대하여, $\Phi_h(D_n)$은 $S_n$의 부분군이고 $D_n \cong \Phi_h(D_n)$이다. 또 $\Phi_h(r)$는 [[cycle-permutation|순환치환]] $(1\ 2\ \cdots\ n)$이고, $\Phi_h(s)$는 $1 \le i \le n - 1$인 $i$를 $n - i$로, $n$을 $n$으로 보낸다.
9. ($n$이 $1$, $2$인 경우) $n = 1$이나 $n = 2$일 때 위의 $D_n$의 정의를 그대로 따라 $S_{\mathbb{Z}_n}$의 부분집합을 만들면, $n = 1$이면 그 집합은 $\{i_{\mathbb{Z}_1}\}$이고, $n = 2$이면 모든 $x$에서 값이 $x + [1]$인 함수 $\tau$에 대하여 $\{i_{\mathbb{Z}_2}, \tau\}$이며 원소가 $2$개이다. 이 사이트는 이면체군 $D_n$을 $n \ge 3$에서만 쓴다.
:::

:::english
For a natural number $n \ge 3$, let $\mathbb{Z}_n$, its addition and $[c]$ be as in the entry on the integers modulo $n$, let $(\mathbb{Z}_n, +)$ be the group of (4) in the entry on groups of numbers, and use the additive notation of that entry. $S_{\mathbb{Z}_n}$ is the symmetric group on the set $\mathbb{Z}_n$; its product is composition (the right-hand factor is applied first) and its identity is the identity permutation $e = i_{\mathbb{Z}_n}$. Powers, the cyclic subgroup $\langle a \rangle$ and the order $\operatorname{ord}$ are as in the entries on powers in a group, cyclic subgroups and the order of an element, and unless stated otherwise they are computed in the group $S_{\mathbb{Z}_n}$.

Define functions $r, s : \mathbb{Z}_n \to \mathbb{Z}_n$ by $r(x) = x + [1]$ and $s(x) = -x$ for all $x \in \mathbb{Z}_n$. Let $D_n$ be the set of all elements $f$ of $S_{\mathbb{Z}_n}$ for which one of the following holds.

- There is an integer $k$ such that $f([c]) = [c + k]$ for every integer $c$.
- There is an integer $k$ such that $f([c]) = [k - c]$ for every integer $c$.

Then the following hold.

1. (Arithmetic in $\mathbb{Z}_n$) Every element of $\mathbb{Z}_n$ is $[c]$ for some integer $c$. For integers $a$, $b$ we have $[a] + [b] = [a + b]$, $-[a] = [-a]$ and $[a] - [b] = [a - b]$, and $[a] = [b]$ exactly when $a \equiv b \pmod n$. Since $n \ge 3$, $[2] \ne [0]$ and $[1] \ne [-1]$.
2. (Elements) $r, s \in D_n$. For all integers $k$ and $c$,
   $$\begin{aligned} r^k([c]) &= [c + k], \\ (r^k s)([c]) &= [k - c]. \end{aligned}$$
   If $f \in D_n$ satisfies $f([c]) = [c + k]$ for every integer $c$, then $f = r^k$; if it satisfies $f([c]) = [k - c]$ for every integer $c$, then $f = r^k s$. Hence
   $$\begin{aligned} D_n = &\{r^k : k \in \mathbb{Z}\} \\ &\cup \{r^k s : k \in \mathbb{Z}\}. \end{aligned}$$
   The elements of the form $r^k$ are called the **rotations** of $D_n$, and those of the form $r^k s$ the **reflections** of $D_n$. These two names are used only for elements of $D_n$; they are different from the reflections of inner product spaces (course Linear Algebra III).
3. (Products and equality) For all integers $k$, $l$,
   $$\begin{aligned} r^k r^l &= r^{k+l}, \\ r^k (r^l s) &= r^{k+l} s, \\ (r^k s) r^l &= r^{k-l} s, \\ (r^k s)(r^l s) &= r^{k-l}. \end{aligned}$$
   Each of $r^k = r^l$ and $r^k s = r^l s$ holds exactly when $k \equiv l \pmod n$, and $r^k \ne r^l s$. That is, no element is both a rotation and a reflection.
4. (The dihedral group) $D_n$ is a subgroup of $S_{\mathbb{Z}_n}$. This group is called the $n$th **dihedral group**. For every integer $k$, $(r^k)^{-1} = r^{-k}$ and $(r^k s)^{-1} = r^k s$. The set of all rotations is $\langle r \rangle = \{r^k : 0 \le k \le n - 1\}$, and the set of all reflections is the right coset $\langle r \rangle s = \{r^k s : 0 \le k \le n - 1\}$. The $2n$ elements listed here, $r^0, r^1, \dots, r^{n-1}$ and $r^0 s, r^1 s, \dots, r^{n-1} s$, are distinct. Hence $D_n$ is a finite group, $|\langle r \rangle| = |\langle r \rangle s| = n$ and $|D_n| = 2n$.
5. (Orders and relations) $\operatorname{ord}(r) = n$. For an integer $k$, if $d = \gcd(k, n)$ and $n = d \cdot n'$, then $\operatorname{ord}(r^k) = n'$, and $r^k = e$ exactly when $n \mid k$. Every reflection has order $2$; in particular $s^2 = e$ and $\operatorname{ord}(s) = 2$. Moreover $srs^{-1} = r^{-1}$, and $sr^k = r^{-k}s$ and $r^k s = sr^{-k}$ for every integer $k$.
6. (Elements of order $2$) If $n$ is odd, the elements of order $2$ in $D_n$ are exactly the $n$ reflections. If $n = 2q$ for an integer $q$, the elements of order $2$ in $D_n$ are exactly the $n$ reflections and $r^q$, and there are $n + 1$ of them.
7. (Not abelian) $rs \ne sr$. Hence $D_n$ is not abelian.
8. (Transfer to vertex labels) The function $h : \{1, \dots, n\} \to \mathbb{Z}_n$ sending each $i$ to $[i]$ is a bijection. For the isomorphism $\Phi_h : S_{\mathbb{Z}_n} \to S_n$ obtained by applying (3) of Cayley's theorem to the group $(\mathbb{Z}_n, +)$ and this $h$, $\Phi_h(D_n)$ is a subgroup of $S_n$ and $D_n \cong \Phi_h(D_n)$. Moreover $\Phi_h(r)$ is the cycle $(1\ 2\ \cdots\ n)$, and $\Phi_h(s)$ sends each $i$ with $1 \le i \le n - 1$ to $n - i$ and sends $n$ to $n$.
9. (The cases $n = 1$, $2$) If $n = 1$ or $n = 2$ and one forms the subset of $S_{\mathbb{Z}_n}$ exactly as in the definition of $D_n$ above, then for $n = 1$ this set is $\{i_{\mathbb{Z}_1}\}$, and for $n = 2$ it is $\{i_{\mathbb{Z}_2}, \tau\}$, where $\tau$ is the function with value $x + [1]$ at every $x$, and it has $2$ elements. This text uses the dihedral group $D_n$ only for $n \ge 3$.
:::

## 직관

정 $n$각형의 꼭짓점에 시계 방향으로 $[0], [1], \dots, [n-1]$을 붙였다고 생각해 봅시다. 시계의 숫자판처럼 $[n-1]$ 다음은 다시 $[0]$입니다. 도형을 한 칸 돌리면 꼭짓점 $[c]$가 $[c+1]$이 있던 자리로 가므로 이것이 $r$이고, 꼭짓점 $[0]$을 지나는 축으로 뒤집으면 $[c]$와 $[-c]$가 자리를 바꾸므로 이것이 $s$입니다. 거울에 비친 시계에서 1시와 11시가 자리를 바꾸는 것과 같습니다. 돌린 뒤 뒤집는 것을 몇 번 거듭해도 결과는 $[c]$를 $[c + k]$로 보내는 "$k$칸 돌리기"이거나 $[c]$를 $[k - c]$로 보내는 "뒤집은 뒤 $k$칸 돌리기"입니다. 이 항목은 이 두 꼴의 치환 전체를 $D_n$으로 정의합니다.

비유가 정의와 맞아떨어지는 곳은 꼭짓점의 번호가 옮겨 가는 방식뿐입니다. 정의에는 평면도 각도도 없고, $D_n$은 $\mathbb{Z}_n$이라는 $n$개짜리 집합 위의 치환들의 모임입니다. 정다각형의 "변을 변으로 보내는 치환"이 정확히 $D_n$의 원소라는 것은 [[dihedral-group-and-polygon|이면체군과 정다각형의 변]]에서 따로 증명합니다.

$n \ge 3$이 필요한 곳은 $[2] \ne [0]$, 곧 "한 칸 앞"과 "한 칸 뒤"가 다르다는 사실입니다. 이것이 회전과 반사가 겹치지 않고 $2n$개가 모두 다르다는 것과, $rs$와 $sr$가 다르다는 것을 줍니다. $n = 2$이면 $[1] = [-1]$이어서 뒤집기가 돌리기와 같아지고, 같은 식은 원소가 $2$개인 집합만 줍니다((9)).

## 증명

:::idea
"$x$에 $[k]$를 더하는 치환"을 정수 $k$에 대응시키는 함수는 $(\mathbb{Z}, +)$에서 $S_{\mathbb{Z}_n}$으로의 준동형이므로 그것의 $k$에서의 값은 $r^k$이다. 그러면 $D_n$의 모든 계산은 정수 $c$에 대한 $[c]$에서의 값을 비교하는 일이 되고, 정수의 덧셈과 $[2] \ne [0]$만으로 끝난다.
:::

:::hint
모든 $x$를 $x + [k]$로 보내는 함수는 군 $(\mathbb{Z}_n, +)$에서 $[k]$에 의한 왼쪽 곱이다. 모든 $x$를 $[k] - x$로 보내는 함수는 두 번 적용하면 제자리이다.
:::

:::hint
$r^k = r^l s$라고 해 보고 두 함수의 $[0]$과 $[1]$에서의 값을 비교하라.
:::

:::proof
증명 내내 정수끼리의 합, 차, 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실을 쓰고, 정수의 부등식은 [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 (Z5), (Z6)을 쓴다. 두 함수가 같다는 것은 [[function|함수]]의 "함수의 같음", 곧 모든 점에서 값이 같다는 것으로 보인다. [[symmetric-group|대칭군]]의 (1)에 의해 $S_{\mathbb{Z}_n}$의 곱 $fg$는 합성이고 $(fg)(x) = f(g(x))$이다.

**(1)** [[integers-modulo-n|법 n의 정수]]의 정의에 의해 $\mathbb{Z}_n = \{[a] : a \in \mathbb{Z}\}$이고, 그 항목의 (2)에 의해 $[a] + [b] = [a + b]$이다. [[number-groups|수로 이루어진 군]]의 (4)에 의해 $-[a] = [-a]$이고, 덧셈 표기의 약속 $[a] - [b] = [a] + (-[b])$에 의해 $[a] - [b] = [a] + [-b] = [a - b]$이다. 법 $n$의 정수의 정의에서 $\mathbb{Z}_n$은 법 $n$ 합동이라는 동치관계의 몫집합이고 $[a]$는 $a$의 동치류이므로, [[equivalence-classes-equal-iff-related|두 동치류가 같을 조건]]에 의해 $[a] = [b]$인 것은 정확히 $a \equiv b \pmod n$일 때이다.

$[2] = [0]$이라 하자. 그러면 $2 \equiv 0 \pmod n$이므로 [[congruence-modulo-n|합동]]의 정의에 의해 $n \mid 2$이다. $n$은 양의 정수이므로 $2$의 양의 약수이고, [[prime-number|소수]]의 진술에 의해 $n \le 2$이다. 이것은 $n \ge 3$과 (Z5), (Z6)에 의해 양립하지 않는다. 따라서 $[2] \ne [0]$이다. $[1] = [-1]$이면 양변에 $[1]$을 더해 $[2] = [0]$이 되므로 $[1] \ne [-1]$이다.

**(2)** *왼쪽 곱으로 보기.* 정수 $k$에 대하여 $L_{[k]}$를 군 $(\mathbb{Z}_n, +)$에서 $[k]$에 의한 왼쪽 곱, 곧 모든 $x$에서 $L_{[k]}(x) = [k] + x$인 함수라 하자. [[group-basic-properties|군의 기본 성질]]의 (10)에 의해 $L_{[k]}$는 전단사이므로 $L_{[k]} \in S_{\mathbb{Z}_n}$이다. $(\mathbb{Z}_n, +)$는 아벨군이므로 $L_{[k]}(x) = x + [k]$이고, (1)에 의해 $L_{[k]}([c]) = [c + k]$이다. 특히 $r = L_{[1]}$이다.

정수 $k$, $l$과 $x \in \mathbb{Z}_n$에서 결합법칙에 의해
$$\begin{aligned} L_{[k+l]}(x) &= ([k] + [l]) + x \\ &= [k] + ([l] + x) \\ &= (L_{[k]} \circ L_{[l]})(x) \end{aligned}$$
이므로 $L_{[k+l]} = L_{[k]} L_{[l]}$이다. 곧 각 정수 $k$에 $L_{[k]}$를 대응시키는 함수 $\psi : \mathbb{Z} \to S_{\mathbb{Z}_n}$은 $(\mathbb{Z}, +)$([[number-groups|수로 이루어진 군]]의 (1))에서 $S_{\mathbb{Z}_n}$으로의 [[group-homomorphism|준동형]]이다. 군 준동형의 (7)의 (iii)에 의해 모든 정수 $k$에서 $\psi(k) = \psi(1)^k$, 곧 $L_{[k]} = r^k$이다. 따라서 모든 정수 $k$, $c$에서 $r^k([c]) = [c + k]$이다.

*$s$와 $r^k s$.* 정수 $k$에 대하여 $g_k : \mathbb{Z}_n \to \mathbb{Z}_n$을 $g_k(x) = [k] - x$로 두면, (1)에 의해 $g_k([c]) = [k - c]$이고 $g_k(g_k([c])) = [k - (k - c)] = [c]$이다. 따라서 $g_k(x) = g_k(y)$이면 $x = g_k(g_k(x)) = g_k(g_k(y)) = y$이고, 모든 $y$에서 $y = g_k(g_k(y))$이므로 $g_k$는 [[injective-surjective-bijective|단사이고 전사]], 곧 $g_k \in S_{\mathbb{Z}_n}$이다. $s([c]) = -[c] = [-c] = [0 - c]$이므로 $s = g_0 \in S_{\mathbb{Z}_n}$이다. 모든 정수 $c$에서
$$\begin{aligned} (r^k s)([c]) &= r^k([-c]) \\ &= [-c + k] = [k - c] \end{aligned}$$
이다.

*$D_n$의 원소.* $r^k$와 $r^k s$는 $S_{\mathbb{Z}_n}$의 원소의 곱이므로 $S_{\mathbb{Z}_n}$의 원소이고, 위의 식에 의해 각각 정의의 첫째 조건과 둘째 조건을 만족하므로 $D_n$에 속한다. 특히 $r = r^1$과 $s = r^0 s$([[power-in-a-group|군의 거듭제곱]]의 정의 $r^0 = e$)는 $D_n$에 속한다. $f \in D_n$이 모든 정수 $c$에서 $f([c]) = [c + k]$이면 $f$와 $r^k$는 $\mathbb{Z}_n$의 모든 원소 $[c]$에서 값이 같으므로 $f = r^k$이다. 모든 $c$에서 $f([c]) = [k - c]$이면 같은 이유로 $f = r^k s$이다. $D_n$의 모든 원소는 정의에 의해 둘 중 하나의 조건을 만족하므로 $D_n = \{r^k : k \in \mathbb{Z}\} \cup \{r^k s : k \in \mathbb{Z}\}$이다.

**(3)** [[laws-of-exponents|지수법칙]]의 (1)에 의해 $r^k r^l = r^{k+l}$이고, 결합법칙에 의해 $r^k(r^l s) = (r^k r^l)s = r^{k+l}s$이다. 모든 정수 $c$에서 (2)와 (1)에 의해
$$\begin{aligned} ((r^k s) r^l)([c]) &= (r^k s)([c + l]) \\ &= [k - (c + l)] \\ &= [(k - l) - c], \\ ((r^k s)(r^l s))([c]) &= (r^k s)([l - c]) \\ &= [k - (l - c)] \\ &= [c + (k - l)] \end{aligned}$$
이므로 (2)의 식과 비교하면 $(r^k s) r^l = r^{k-l} s$, $(r^k s)(r^l s) = r^{k-l}$이다.

$r^k = r^l$이면 $[0]$에서의 값을 비교해 $[k] = [l]$, 곧 (1)에 의해 $k \equiv l \pmod n$이다. 거꾸로 $k \equiv l \pmod n$이면 $[k] = [l]$이므로 모든 $c$에서 $r^k([c]) = [c] + [k] = [c] + [l] = r^l([c])$이고 $r^k = r^l$이다. $r^k s = r^l s$이면 $[0]$에서의 값을 비교해 $[k] = [l]$, 곧 $k \equiv l \pmod n$이다. 거꾸로 $[k] = [l]$이면 모든 $c$에서 $(r^k s)([c]) = [k] - [c] = [l] - [c] = (r^l s)([c])$이므로 $r^k s = r^l s$이다.

$r^k = r^l s$라 하자. $[0]$에서의 값을 비교하면 $[k] = [l]$이고, $[1]$에서의 값을 비교하면 $[1 + k] = [l - 1]$이다. 따라서 $[k] + [1] = [l] - [1] = [k] - [1]$이고, [[group-basic-properties|군의 기본 성질]]의 (7)로 $[k]$를 소거하면 $[1] = -[1] = [-1]$이 되어 (1)에 어긋난다. 따라서 $r^k \ne r^l s$이다.

**(4)** $e = r^0 \in D_n$이다. (2)에 의해 $D_n$의 두 원소는 각각 $r^k$나 $r^k s$ 꼴이므로 (3)의 네 식에 의해 그 곱은 다시 $r^m$이나 $r^m s$ 꼴이고 $D_n$에 속한다. (3)에 의해 $r^k r^{-k} = r^0 = e$이고 $(r^k s)(r^k s) = r^{k-k} = e$이므로 군의 기본 성질의 (3)에 의해 $(r^k)^{-1} = r^{-k}$, $(r^k s)^{-1} = r^k s$이며, 이 역원은 $D_n$에 속한다. [[subgroup-criteria|부분군 판정법]]의 (1)에 의해 $D_n$은 $S_{\mathbb{Z}_n}$의 부분군이다.

*$r$의 위수.* (3)에 의해 정수 $k$에서 $r^k = e = r^0$인 것은 정확히 $k \equiv 0 \pmod n$, 곧 합동의 정의에 의해 $n \mid k$일 때이다. 따라서 $r^n = e$이다. 자연수 $m$이 $r^m = e$를 만족하면 $n \mid m$이고 $n$은 $m$의 양의 약수이므로 [[prime-number|소수]]의 진술에 의해 $n \le m$이다. [[order-of-an-element|원소의 위수]]의 정의의 "거꾸로" 문장에 의해 $r$의 위수는 유한하고 $\operatorname{ord}(r) = n$이다.

*원소의 목록.* [[cyclic-subgroup|순환 부분군]]의 정의에 의해 $\langle r \rangle = \{r^k : k \in \mathbb{Z}\}$는 회전 전체의 집합이고, [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (1)에 의해 $\langle r \rangle = \{r^k : 0 \le k \le n - 1\}$, 이 $n$개의 원소는 서로 다르며 $|\langle r \rangle| = n$이다. [[left-coset|잉여류]]의 (7)에 의해 각 $g \in \langle r \rangle$에 $gs$를 대응시키는 함수 $\langle r \rangle \to \langle r \rangle s$는 전단사이고 $|\langle r \rangle s| = n$이다. $\langle r \rangle s = \{r^k s : k \in \mathbb{Z}\}$는 반사 전체의 집합이고, 전단사의 상이므로 $\langle r \rangle s = \{r^k s : 0 \le k \le n - 1\}$이며 이 $n$개의 원소는 서로 다르다. (3)에 의해 $\langle r \rangle \cap \langle r \rangle s = \emptyset$이다. $\langle r \rangle$과 $\langle r \rangle s$는 원소를 $n$개씩 갖는 [[finite-set|유한집합]]이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 $D_n = \langle r \rangle \cup \langle r \rangle s$는 유한집합이고 $|D_n| = n + n = 2n$이다. 목록의 $2n$개의 원소는 같은 집합 안에서 서로 다르고 두 집합은 서로소이므로 모두 서로 다르다.

**(5)** $\operatorname{ord}(r) = n$은 (4)에서 보였다. [[order-of-a-power|거듭제곱의 위수]]의 (3)에 의해 $\operatorname{ord}(r^k) = n'$이고, 원소의 위수의 (2)에 의해 $r^k = e$인 것은 정확히 $n \mid k$일 때이다.

반사 $r^k s$에 대하여 (3)에 의해 $(r^k s)^2 = (r^k s)(r^k s) = r^0 = e$이고, (3)에 의해 $r^k s \ne r^0 = e$이다. 자연수 $m$이 $(r^k s)^m = e$를 만족하면 $m \ne 1$이므로 (Z5)와 (Z1)에 의해 $m \ge 2$이다. 원소의 위수의 정의의 "거꾸로" 문장에 의해 $\operatorname{ord}(r^k s) = 2$이다. $k = 0$으로 두면 $s = r^0 s$이므로 $s^2 = e$, $\operatorname{ord}(s) = 2$이다.

$s^{-1} = s$이다((4)에서 $k = 0$). (3)에 의해 $sr^k = (r^0 s) r^k = r^{-k}s$이고, 이 식의 $k$에 $-k$를 넣으면 $sr^{-k} = r^k s$이다. 따라서
$$\begin{aligned} srs^{-1} &= (sr)s = (r^{-1}s)(r^0 s) \\ &= r^{-1-0} = r^{-1} \end{aligned}$$
이다.

**(6)** (5)에 의해 반사는 모두 위수가 $2$이다. 회전은 (4)에 의해 $0 \le k \le n - 1$인 $r^k$이다. [[order-of-an-element|원소의 위수]]의 (1)과 (2)에 의해 $\operatorname{ord}(r^k) = 2$인 것은 정확히 $r^k \ne e$이고 $(r^k)^2 = r^{2k} = e$일 때, 곧 (5)에 의해 $n \nmid k$이고 $n \mid 2k$일 때이다. ($r^k \ne e$이고 $r^{2k} = e$이면 위수는 $2$를 나누는 자연수 가운데 $1$이 아닌 것이므로 $2$이다. 원소의 위수의 (2)에서 $\operatorname{ord}(r^k) \mid 2$이고, $2$의 양의 약수 $d$는 [[prime-number|소수]]의 진술에 의해 $1 \le d \le 2$이므로 (Z1), (Z5)에 의해 $1$이나 $2$이다. 위수가 $1$이면 원소의 위수의 (1)에 의해 $r^k = e$이다.)

$0 \le k \le n - 1$이고 $n \mid 2k$라 하자. $2k = nt$인 정수 $t$가 있다. $0 \le 2k \le 2n - 2 < 2n$이다. $t \le -1$이면 $nt \le -n < 0$이고 $t \ge 2$이면 $nt \ge 2n$이므로(소수 항목의 (Z3)) (Z5), (Z1)에 의해 $t = 0$이거나 $t = 1$이다. $t = 0$이면 [[integer-cancellation|소거 법칙]]의 (1)에 의해 $k = 0$이고 $r^k = e$이다. $t = 1$이면 $n = 2k$이다.

- $n$이 홀수이면 $n = 2k$는 $n$이 짝수라는 뜻이므로 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실에 어긋난다. 따라서 위수가 $2$인 회전은 없고, 위수가 $2$인 원소는 정확히 반사들이며 (4)에 의해 $n$개이다.
- $n = 2q$이면 $2k = 2q$이고 소거 법칙의 (2)에 의해 $k = q$이다. 거꾸로 $k = q$이면 $2q = n > 0$에서 $q > 0$(소수 항목의 (Z2)에 의해 $q \le 0$이면 $2q \le 0$)이고 $q < q + q = n$이므로 $1 \le q \le n - 1$이어서 $n \nmid q$(자연수 $q$를 $n$이 나누면 $n \le q$)이고, $n \mid 2q$이다. 따라서 위수가 $2$인 회전은 정확히 $r^q$ 하나이다. 반사 전체와 $\{r^q\}$는 (3)에 의해 서로소이므로 서로소인 합집합의 원소의 개수의 (1)에 의해 위수가 $2$인 원소는 $n + 1$개이다.

**(7)** $rs = r^1 s$이고 (5)에 의해 $sr = r^{-1}s$이다. $rs = sr$이면 (3)에 의해 $1 \equiv -1 \pmod n$, 곧 (1)에 의해 $[1] = [-1]$이 되어 (1)에 어긋난다. 따라서 $rs \ne sr$이고 $D_n$은 아벨군이 아니다.

**(8)** *$h$는 전단사.* $1 \le i, j \le n$이고 $h(i) = h(j)$라 하자. (1)에 의해 $i \equiv j \pmod n$, 곧 $i - j = nc$인 정수 $c$가 있다. $i \ne j$라 하면 (Z5)에 의해 $i < j$이거나 $j < i$이다. $i < j$이면 $j - i = n(-c)$는 $1 \le j - i \le n - 1$인 정수이고 $n$이 나누므로 소수 항목의 진술에 의해 $n \le j - i$가 되어 모순이다. $j < i$이면 $i - j = nc$가 $1 \le i - j \le n - 1$이고 같은 이유로 모순이다. 따라서 $i = j$이고 $h$는 단사이다. $\mathbb{Z}_n$의 원소는 [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 $0 \le m \le n - 1$인 정수 $m$에 대한 $[m]$이다. $m \ge 1$이면 $h(m) = [m]$이고, $m = 0$이면 $n \equiv 0 \pmod n$이므로 $h(n) = [n] = [0]$이다. 따라서 $h$는 전사이다.

*옮기기.* (1)과 수로 이루어진 군의 (4)에 의해 $(\mathbb{Z}_n, +)$는 원소가 $n$개인 군이므로 [[cayley-theorem|케일리 정리]]의 (3)에 의해 각 $f$에 $h^{-1} \circ f \circ h$를 대응시키는 $\Phi_h : S_{\mathbb{Z}_n} \to S_n$은 동형사상이다. (4)에 의해 $D_n$은 $S_{\mathbb{Z}_n}$의 부분군이므로 [[group-isomorphism|군의 동형]]의 (3)의 (iv)에 의해 $\Phi_h(D_n)$은 $S_n$의 부분군이고 $D_n \cong \Phi_h(D_n)$이다.

$1 \le i \le n - 1$이면 $2 \le i + 1 \le n$이고 $r(h(i)) = [i + 1] = h(i + 1)$이므로 [[inverse-function|역함수]]의 $h^{-1} \circ h = i_{\{1, \dots, n\}}$에 의해 $\Phi_h(r)(i) = h^{-1}(h(i + 1)) = i + 1$이다. $i = n$이면 $r([n]) = [n + 1] = [1] = h(1)$이므로($n + 1 \equiv 1$) $\Phi_h(r)(n) = 1$이다. 순환치환의 표기의 정의에서 $k = n$, $a_i = i$로 두면 $(1\ 2\ \cdots\ n)$은 $i \le n - 1$을 $i + 1$로, $n$을 $1$로 보내는 함수이므로 $\Phi_h(r) = (1\ 2\ \cdots\ n)$이다. $1 \le i \le n - 1$이면 $1 \le n - i \le n - 1$이고 $s([i]) = [-i] = [n - i] = h(n - i)$이므로($-i \equiv n - i$) $\Phi_h(s)(i) = n - i$이다. $s([n]) = [-n] = [0] = [n] = h(n)$이므로 $\Phi_h(s)(n) = n$이다.

**(9)** $n = 1$이면 [[integers-modulo-n|법 n의 정수]]의 (5)에 의해 $\mathbb{Z}_1 = \{[0]\}$이고, [[symmetric-group|대칭군]]의 (2)에 의해 $S_{\mathbb{Z}_1} = \{i_{\mathbb{Z}_1}\}$이다. $i_{\mathbb{Z}_1}$은 $k = 0$으로 정의의 첫째 조건을 만족하므로 그 집합은 $\{i_{\mathbb{Z}_1}\}$이다. $n = 2$이면 법 $n$의 정수의 (1)에 의해 $\mathbb{Z}_2 = \{[0], [1]\}$이고 $[0] \ne [1]$이다. $\tau([0]) = [1]$, $\tau([1]) = [2] = [0]$이므로 대칭군의 (3)에 의해 $S_{\mathbb{Z}_2} = \{i_{\mathbb{Z}_2}, \tau\}$이고 $i_{\mathbb{Z}_2} \ne \tau$이다. 모든 정수 $c$에서 $i_{\mathbb{Z}_2}([c]) = [c + 0]$, $\tau([c]) = [c + 1]$이므로 두 원소 모두 정의의 첫째 조건을 만족한다. 따라서 그 집합은 $S_{\mathbb{Z}_2} = \{i_{\mathbb{Z}_2}, \tau\}$이고 원소가 $2$개이다.
:::

## 예시와 반례

:::example[D₆의 반사 여섯 개]
$n = 6$이라 합시다. 반사 $r^k s$가 꼭짓점 $[c]$를 고정하는 것은 (2)에 의해 $[k - c] = [c]$, 곧 (1)에 의해 $6 \mid (k - 2c)$일 때입니다.

- $k$가 홀수이면 $k - 2c$는 홀수이고, $6$의 배수는 $6t = 2(3t)$로 짝수이므로 $6 \mid (k - 2c)$일 수 없습니다. 따라서 $rs$, $r^3 s$, $r^5 s$는 어느 꼭짓점도 고정하지 않습니다.
- $k = 0$이면 $[c] = [0]$, $[3]$에서 $-2c$가 $0$, $-6$이 되어 $6$의 배수이므로 $s$는 $[0]$과 $[3]$을 고정합니다. 같은 계산으로 $r^2 s$는 $[1]$과 $[4]$를, $r^4 s$는 $[2]$와 $[5]$를 고정합니다.

$\mathbb{Z}_6$의 여섯 원소를 모두 넣어 보면 이것 말고 고정점은 없습니다. 예컨대 $s$에서 $c = 1, 2, 4, 5$이면 $-2c = -2, -4, -8, -10$은 $6$의 배수가 아닙니다. 정육각형의 그림으로 보면 앞의 세 반사는 마주 보는 변의 가운데를 지나는 축으로, 뒤의 세 반사는 마주 보는 두 꼭짓점을 지나는 축으로 뒤집는 것에 해당합니다.
:::

:::counterexample[D₄에서 rs와 sr]
$n = 4$에서 (5)에 의해 $sr = r^{-1}s = r^3 s$입니다. 두 원소를 (8)의 $\Phi_h$로 $S_4$에 옮기면, $\Phi_h(r^k s)$는 $i$를 $[k - i]$에 해당하는 번호로 보내므로
$$\begin{aligned} \Phi_h(rs) &= (1\ 4)(2\ 3), \\ \Phi_h(sr) &= (1\ 2)(3\ 4) \end{aligned}$$
입니다. 예컨대 $rs$는 $1$을 $[1 - 1] = [0] = [4]$로, $4$를 $[1 - 4] = [-3] = [1]$로 보냅니다. 두 치환은 $1$의 상이 $4$와 $2$로 다르므로 $rs \ne sr$입니다. 곱하는 순서를 반대로 읽으면, 곧 왼쪽 것을 먼저 적용하면 $rs$의 값으로 $(1\ 2)(3\ 4)$를 얻게 되므로, 이 사이트처럼 오른쪽 것을 먼저 적용한다는 약속을 지켜 읽어야 합니다.
:::

## 확인 질문

:::check[$D_n$의 원소 $f$가 $f([0]) = [0]$을 만족하면 $f$는 무엇인가?]
$e$이거나 $s$입니다. (2)에 의해 $f = r^k$이면 $f([0]) = [k]$이고, $[k] = [0]$이면 (3)에 의해 $r^k = r^0 = e$입니다. $f = r^k s$이면 $f([0]) = [k]$이고, 같은 이유로 $r^k s = r^0 s = s$입니다. $e$와 $s$는 실제로 $[0]$을 고정하고, (3)에 의해 서로 다릅니다.
:::

:::check[$D_{12}$에서 위수가 $4$인 원소는 몇 개인가?]
$2$개, 곧 $r^3$과 $r^9$입니다. 반사는 (5)에 의해 위수가 $2$입니다. 회전 $r^k$($0 \le k \le 11$)의 위수는 (5)에 의해 $12 = \gcd(k, 12) \cdot n'$의 $n'$이므로, 위수가 $4$인 것은 정확히 $\gcd(k, 12) = 3$일 때입니다($12 = 3 \cdot 4$이고 [[integer-cancellation|소거 법칙]]으로 $n'$이 하나로 정해집니다). $0 \le k \le 11$ 가운데 $\gcd(k, 12) = 3$인 것은 $3$의 배수 $0, 3, 6, 9$ 가운데 $\gcd$가 각각 $12, 3, 6, 3$이므로 $k = 3, 9$뿐입니다.
:::
