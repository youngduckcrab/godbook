---
title: 실사영공간의 법 2 코호몰로지 환
title_en: The Mod 2 Cohomology Ring of Real Projective Space
aliases: [실사영공간의 코호몰로지 환, cohomology ring of real projective space, truncated polynomial ring]
kind: theorem
field: algebraic-topology
msc: ["55N45", "55M35"]
level: grad
summary: "n차원 실사영공간의 법 2 코호몰로지는 1차 류 하나의 거듭제곱으로 차수마다 생성되고, n + 1제곱에서 처음 0이 됨을 이중 덮개의 완전열로 증명한다. 그래서 낮은 차원의 실사영공간은 높은 차원의 것의 수축이 아니며, 3차원 실사영공간은 정수 계수 호몰로지가 같은 쐐기공간과 호모토피 동치가 아니다."
requires: [integers-modulo-n, field, polynomial-ring, retraction, homotopy-of-maps, homotopy-equivalence, unit-sphere-in-rn, orbit-space-examples, quotient-topology, wedge-of-spaces, finite-cw-complex, homology-of-projective-spaces, universal-coefficient-theorem-for-cohomology, cup-product, cohomology-rings-of-tori-and-sphere-products, double-cover-cohomology-sequence]
proof: full
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "38 Applications 의 Example 38.8, p. 114; 30절, p. 88"
    checked: original
    note: "(1)의 환을 적은 곳이다. 출처는 푸앵카레 쌍대성으로 얻고, 이 항목은 이중 덮개의 완전열로 얻는다. 출처의 무한 차원 실사영공간은 다루지 않는다. 88쪽은 ℝP² 의 법 2 교차형식이 0이 아니라고 적으며, 예 '이차원의 경우'와 겹친다."
  - ref: chen-napkin
    loc: "Application of cohomology 장의 예 Cohomology ring of real and complex projective space, tex/homology/cup-product.tex:430–443, ℝP² 의 설명 449–492, 연습문제 630–634, 991–997, 장 끝의 문제 1022–1027; Singular cohomology 장 끝의 문제, tex/homology/cohomology.tex:793–804"
    checked: original
    note: "(1)의 환을 증명 없이 적는다. (4)는 장 끝의 문제이고, 예 '이차원의 경우'는 630–634행의 연습문제이다. 출처의 힌트도 법 2 계수의 컵곱을 쓰라는 것이다. 449–492행은 ℝP² 의 1차 류의 제곱이 0이 아님을 그림으로 설명한다. 991–997행은 ℝP³ 과 S¹ × S² 의 법 2 환을 견주는 연습문제이고, Singular cohomology 장의 문제는 실사영공간의 법 2 코호몰로지를 차수마다 구하는 것이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "8.3 절, Theorem 8.3.4, p.175; 11.3.1 소절, pp.249–250"
    checked: original
    note: "Theorem 8.3.4 는 (1)의 환과 무한 차원 실사영공간의 환을 적는다. 11.3.1 소절은 무한 차원 실사영공간에서 대각사상의 사슬 근사로 곱을 계산한다. 이 항목은 이중 덮개의 완전열로 얻는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
계수는 따로 적지 않으면 [[integers-modulo-n|법 2의 정수]] $\mathbb{Z}_2$이고 $H^p(X) = H^p(X; \mathbb{Z}_2)$로 쓴다. $n \ge 0$과 $p$는 정수이다. $n \ge 1$일 때 $\mathbb{R}\mathrm{P}^n$은 [[orbit-space-examples|작용으로 얻는 피복의 예]]의 실사영공간이고, 한 점 공간 $\mathbb{R}\mathrm{P}^0$과 류 $w_n \in H^1(\mathbb{R}\mathrm{P}^n)$은 [[double-cover-cohomology-sequence|이중 덮개의 코호몰로지 완전열]]의 (7)의 것이다. $x \in \mathbb{S}^n$의 류를 $[x]$로 쓴다. 컵곱과 환 $H^*(X)$는 [[cup-product|컵곱과 코호몰로지 환]]의 것이고, $w_n^p$는 $w_n$을 $p$번 곱한 컵곱, $w_n^0 = 1$이다. $\mathbb{Z}_2[T]$는 [[polynomial-ring|다항식환]]이다. 쐐기공간은 [[wedge-of-spaces|쐐기공간]], 수축사상은 [[retraction|수축사상]]의 것이다.

$0 \le m \le n$일 때 $[x]$를 뒤에 $0$을 채운 $[x, 0, \dots, 0]$으로 보내는 함수를 $j : \mathbb{R}\mathrm{P}^m \to \mathbb{R}\mathrm{P}^n$으로 쓴다.

다음이 성립한다.

1. (환) $0 \le p \le n$이면 $w_n^p$는 $H^p(\mathbb{R}\mathrm{P}^n)$의 기저이고, 다른 $p$에서 $H^p(\mathbb{R}\mathrm{P}^n)$은 영가군이다. 따라서 $T$를 $w_n$으로 보내는 환 준동형은 동형사상
   $$
   \mathbb{Z}_2[T]/(T^{n+1}) \to H^*(\mathbb{R}\mathrm{P}^n)
   $$
   을 준다.
2. (작은 차원의 실사영공간) $0 \le m \le n$이면 $j^*w_n = w_m$이다. 따라서 $j^* : H^p(\mathbb{R}\mathrm{P}^n) \to H^p(\mathbb{R}\mathrm{P}^m)$은 $p \le m$에서 동형사상이고 $p > m$에서 $0$이다.
3. (수축이 아니다) $1 \le m < n$이면, $r \circ j$가 $\mathbb{R}\mathrm{P}^m$의 항등함수와 [[homotopy-of-maps|호모토픽]]인 연속함수 $r : \mathbb{R}\mathrm{P}^n \to \mathbb{R}\mathrm{P}^m$은 없다. 특히 $j(\mathbb{R}\mathrm{P}^m)$은 $\mathbb{R}\mathrm{P}^n$의 수축이 아니다.
4. ($\mathbb{R}\mathrm{P}^3$과 쐐기공간) $0$-세포 $[e_1] \in \mathbb{R}\mathrm{P}^2$와 $e_4 \in \mathbb{S}^3$에서 붙인 쐐기공간 $\mathbb{R}\mathrm{P}^2 \vee \mathbb{S}^3$과 $\mathbb{R}\mathrm{P}^3$은 모든 $k$에서 $H_k(\,\cdot\,; \mathbb{Z})$가 서로 동형이다. 그러나 두 공간은 [[homotopy-equivalence|호모토피 동치]]가 아니다. $w_3^3 \ne 0$이지만 $\mathbb{R}\mathrm{P}^2 \vee \mathbb{S}^3$에서는 모든 $1$차 류의 세제곱이 $0$이다.
:::

:::english
Coefficients are $\mathbb{Z}_2$ unless stated otherwise, and $H^p(X) = H^p(X; \mathbb{Z}_2)$. Let $n \ge 0$ and $p$ be integers. $\mathbb{R}\mathrm{P}^n$ is real projective space for $n \ge 1$ and a one-point space for $n = 0$, and $w_n \in H^1(\mathbb{R}\mathrm{P}^n)$ is the class of the standard double cover. The class of $x \in \mathbb{S}^n$ is written $[x]$. $w_n^p$ is the cup product of $p$ copies of $w_n$, with $w_n^0 = 1$.

For $0 \le m \le n$ let $j : \mathbb{R}\mathrm{P}^m \to \mathbb{R}\mathrm{P}^n$ be the map sending $[x]$ to $[x, 0, \dots, 0]$.

The following hold.

1. (Ring) For $0 \le p \le n$ the class $w_n^p$ is a basis of $H^p(\mathbb{R}\mathrm{P}^n)$, and for the other $p$ this module is zero. Hence the ring homomorphism sending $T$ to $w_n$ gives an isomorphism
   $$
   \mathbb{Z}_2[T]/(T^{n+1}) \to H^*(\mathbb{R}\mathrm{P}^n).
   $$
2. (Smaller projective spaces) If $0 \le m \le n$, then $j^*w_n = w_m$. Hence $j^* : H^p(\mathbb{R}\mathrm{P}^n) \to H^p(\mathbb{R}\mathrm{P}^m)$ is an isomorphism for $p \le m$ and $0$ for $p > m$.
3. (Not a retract) If $1 \le m < n$, there is no continuous $r : \mathbb{R}\mathrm{P}^n \to \mathbb{R}\mathrm{P}^m$ for which $r \circ j$ is homotopic to the identity of $\mathbb{R}\mathrm{P}^m$. In particular $j(\mathbb{R}\mathrm{P}^m)$ is not a **retract** of $\mathbb{R}\mathrm{P}^n$.
4. ($\mathbb{R}\mathrm{P}^3$ and a wedge sum) The wedge sum $\mathbb{R}\mathrm{P}^2 \vee \mathbb{S}^3$ at the $0$-cells $[e_1] \in \mathbb{R}\mathrm{P}^2$ and $e_4 \in \mathbb{S}^3$ and the space $\mathbb{R}\mathrm{P}^3$ have isomorphic $H_k(\,\cdot\,; \mathbb{Z})$ for all $k$. However, they are not homotopy equivalent: $w_3^3 \ne 0$, while in $\mathbb{R}\mathrm{P}^2 \vee \mathbb{S}^3$ the cube of every class of degree $1$ is $0$.
:::

## 직관

$\mathbb{R}\mathrm{P}^n$은 법 2로 보면 $0$부터 $n$까지 차수마다 류를 하나씩 가집니다. 호몰로지에서는 이들이 따로 놓인 $n + 1$개의 류일 뿐이지만, 곱을 보면 모두 $1$차 류 하나에서 나온 거듭제곱입니다.

$1$차 류 $w_n$은 길을 따라 한 바퀴 돌 때 구면 위의 점이 대척점으로 바뀌는지를 잽니다. 이 류를 곱하는 것이 이중 덮개의 완전열의 연결 준동형이므로, 곱이 $0$이 되는지는 구면의 코호몰로지를 보면 압니다. 구면은 $0$차와 $n$차 사이에 아무것도 없어서, 그 사이에서는 $w_n$을 곱하는 일이 아무것도 잃지 않습니다. $n$차에 이르러서야 구면의 류가 나타나고 사슬이 끝납니다.

(3)과 (4)는 이 사슬의 길이를 씁니다. $\mathbb{R}\mathrm{P}^m$에서는 $w_m$의 $m + 1$제곱이 $0$인데 $\mathbb{R}\mathrm{P}^n$에서는 아직 $0$이 아닙니다. 한쪽에서 사라진 곱을 다른 쪽에서 되살릴 수는 없으므로 수축사상이 없습니다. 쐐기공간에서는 조각이 점 하나로만 이어져 있어 $1$차 류의 거듭제곱이 $\mathbb{S}^3$의 류에 닿지 못합니다.

## 증명

:::idea
이중 덮개 $\mathbb{S}^n \to \mathbb{R}\mathrm{P}^n$의 완전열에서 $H^{p-1}(\mathbb{S}^n)$이 영가군이면 $w_n$을 곱하는 $H^{p-1}(\mathbb{R}\mathrm{P}^n) \to H^p(\mathbb{R}\mathrm{P}^n)$은 단사이다.
:::

:::hint
$p = 1$인 경우에는 $H^0(\mathbb{S}^n)$이 영가군이 아니다. 이때 필요한 것은 $w_n \ne 0$이다.
:::

:::hint
(3)에서 $r^*w_m$은 $0$이거나 $w_n$이다. $r \circ j$의 조건은 어느 쪽을 고르는가?
:::

:::proof
**(1).** $n = 0$이면 $\mathbb{R}\mathrm{P}^0$은 한 점 공간이므로 $H^0$의 기저는 $1$이고 다른 차수는 영가군이다. $n \ge 1$이라 하자. [[homology-of-projective-spaces|사영공간의 호몰로지]]의 (2)와 (3)에 의해 $\mathbb{R}\mathrm{P}^n$은 유한 CW 복합체이고 $H_p(\mathbb{R}\mathrm{P}^n; \mathbb{Z}_2)$는 $0 \le p \le n$에서 $\mathbb{Z}_2$와 동형, 다른 $p$에서 영가군이다. $\mathbb{Z}_2$는 [[field|체]]이므로 [[universal-coefficient-theorem-for-cohomology|코호몰로지의 보편 계수 정리]]의 (4)의 (ii)에 의해 $H^p(\mathbb{R}\mathrm{P}^n)$의 차원도 같다. 그러므로 $0 \le p \le n$에서 $w_n^p \ne 0$임을 보이면 된다.

$p = 0$이면 $w_n^0 = 1 \ne 0$이고, $p = 1$이면 이중 덮개의 코호몰로지 완전열의 (7)에서 $w_n \ne 0$이다. $2 \le p \le n$이고 $w_n^{p-1} \ne 0$이라 하자. 같은 항목의 (4)에 의해
$$
\begin{aligned}
&H^{p-1}(\mathbb{S}^n) \xrightarrow{\ (q_n)_!\ } H^{p-1}(\mathbb{R}\mathrm{P}^n) \\
&\quad \xrightarrow{\ w_n \smile\ } H^p(\mathbb{R}\mathrm{P}^n)
\end{aligned}
$$
은 가운데에서 완전하고, $0 < p - 1 < n$이므로 $H^{p-1}(\mathbb{S}^n)$은 영가군이다([[cohomology-rings-of-tori-and-sphere-products|원환면과 구면의 곱의 코호몰로지 환]]의 구면의 류). 따라서 $w_n$을 곱하는 것은 단사이고 $w_n^p = w_n \smile w_n^{p-1} \ne 0$이다.

$H^*(\mathbb{R}\mathrm{P}^n)$은 $\mathbb{Z}_2$-대수이고 그 안에서 $w_n$의 거듭제곱은 서로 교환되므로 $\sum_p c_pT^p$를 $\sum_p c_pw_n^p$로 보내는 환 준동형 $\mathbb{Z}_2[T] \to H^*(\mathbb{R}\mathrm{P}^n)$이 있다. $p > n$이면 $w_n^p = 0$이고 $1, w_n, \dots, w_n^n$은 $H^*(\mathbb{R}\mathrm{P}^n)$의 기저이므로, 이것은 전사이고 그 핵은 $c_0 = \cdots = c_n = 0$인 다항식 전체, 곧 $(T^{n+1})$이다.

**(2).** $x$를 $(x, 0, \dots, 0)$으로 보내는 $\tilde\jmath : \mathbb{S}^m \to \mathbb{S}^n$은 연속이고 $\tilde\jmath(-x) = -\tilde\jmath(x)$이며 $q_n \circ \tilde\jmath = j \circ q_m$이다. 따라서 $j$는 연속이고([[quotient-topology|몫위상]]. $m = 0$이면 정의역이 한 점 공간이다), 이중 덮개의 코호몰로지 완전열의 (5)에 의해 $j^*w_n = w_m$이다. $j^*w_n^p = w_m^p$이므로 (1)에서 나머지가 나온다.

**(3).** 그런 $r$이 있다고 하자. $j^* \circ r^*$는 $H^*(\mathbb{R}\mathrm{P}^m)$의 항등함수이다. (1)에 의해 $r^*w_m = c\,w_n$인 $c \in \mathbb{Z}_2$가 있고, $w_m = j^*r^*w_m = c\,j^*w_n = c\,w_m$이며 $m \ge 1$이라 $w_m \ne 0$이므로 $c = 1$이다. 그런데 $w_m^{m+1} = 0$이므로
$$
w_n^{m+1} = r^*(w_m^{m+1}) = 0
$$
이다. $m + 1 \le n$이므로 (1)과 모순이다. $r_0 : \mathbb{R}\mathrm{P}^n \to j(\mathbb{R}\mathrm{P}^m)$이 수축사상이라 하자. 사영공간의 호몰로지의 (2)에 의해 $j$는 그 상으로의 위상동형사상을 주므로, 그 역함수를 $r_0$에 이은 $r$은 $r \circ j$가 항등함수인 연속함수이다. 이것은 없다.

**(4).** $W = \mathbb{R}\mathrm{P}^2 \vee \mathbb{S}^3$이라 하자. 사영공간의 호몰로지의 (3)에 의해 정수 계수에서 $H_0$, $H_1$, $H_2$, $H_3$은 $\mathbb{R}\mathrm{P}^3$에서 차례로 $\mathbb{Z}$, $\mathbb{Z}_2$, $0$, $\mathbb{Z}$이고 $\mathbb{R}\mathrm{P}^2$에서 $\mathbb{Z}$, $\mathbb{Z}_2$, $0$, $0$이며, 나머지는 영가군이다. $[e_1]$은 $\mathbb{R}\mathrm{P}^2$의 $0$-세포이고 $e_4$는 [[finite-cw-complex|유한 CW 복합체]]의 (7)의 (i)에서 $\mathbb{S}^3$의 $0$-세포이므로, 원환면과 구면의 곱의 코호몰로지 환의 (3)의 (i)에 의해 $k \ge 1$에서 $H_k(W; \mathbb{Z}) \cong H_k(\mathbb{R}\mathrm{P}^2; \mathbb{Z}) \oplus H_k(\mathbb{S}^3; \mathbb{Z})$이다. $W$는 경로연결이므로 $H_0(W; \mathbb{Z}) \cong \mathbb{Z}$이다. 두 공간의 호몰로지는 모든 차수에서 같다.

$a \in H^1(W)$라 하자. $k_X : \mathbb{R}\mathrm{P}^2 \to W$와 $k_Y : \mathbb{S}^3 \to W$는 쐐기공간의 함수이고, $\rho : W \to \mathbb{R}\mathrm{P}^2$는 첫째 좌표로의 사영이다. $\rho \circ k_X$는 항등함수이고 $\rho \circ k_Y$는 상수함수이다. 같은 (3)의 (i)에 의해 $H_1(W; \mathbb{Z}_2)$는 $(k_X)_*$와 $(k_Y)_*$의 상으로 생성되고 $H_1(\mathbb{S}^3; \mathbb{Z}_2)$는 영가군이므로, $(k_X)_* : H_1(\mathbb{R}\mathrm{P}^2; \mathbb{Z}_2) \to H_1(W; \mathbb{Z}_2)$는 전사이다. $b = a - \rho^*k_X^*a$라 하면 $k_X^*b = 0$이므로 모든 $\xi \in H_1(\mathbb{R}\mathrm{P}^2; \mathbb{Z}_2)$에서 $\langle b, (k_X)_*\xi \rangle = \langle k_X^*b, \xi \rangle = 0$이고, $b$는 $H_1(W; \mathbb{Z}_2)$ 전체에서 값이 $0$이다. 체 계수에서 평가 준동형은 단사이므로(보편 계수 정리의 (4)의 (ii)) $b = 0$이다. 따라서
$$
a \smile a \smile a = \rho^*\bigl((k_X^*a)^3\bigr) = 0
$$
이다. $H^3(\mathbb{R}\mathrm{P}^2)$는 영가군이기 때문이다.

호모토피 동치사상 $f : W \to \mathbb{R}\mathrm{P}^3$이 있다면 $f^*$는 환의 동형이다(컵곱과 코호몰로지 환의 (3)). $f^*(w_3^3) = (f^*w_3)^3 = 0$인데 $w_3^3 \ne 0$이므로 모순이다.
:::

## 예시와 반례

:::example[이차원의 경우]
$H^*(\mathbb{R}\mathrm{P}^2)$의 원소는 $c_0 + c_1w_2 + c_2w_2^2$의 꼴로 모두 $8$개입니다. $\mathbb{S}^1 \vee \mathbb{S}^2$도 법 2 호몰로지가 $0$, $1$, $2$차에 $\mathbb{Z}_2$ 하나씩이지만, (4)와 같은 논법으로 $1$차 류의 제곱이 $0$입니다. 그래서 두 공간은 호모토피 동치가 아닙니다. 정수 계수에서는 $H_1$이 $\mathbb{Z}_2$와 $\mathbb{Z}$로 이미 다르므로 호몰로지만으로도 구별됩니다. (4)의 짝은 정수 계수로도 구별되지 않습니다.
:::

:::example[기본군도 같은 두 공간]
(4)의 두 공간은 기본군도 같습니다. $\mathbb{R}\mathrm{P}^3$의 기본군은 원소가 둘인 군입니다. $[e_1]$은 첫 좌표가 $0$이 아닌 점으로 된 열린 근방을 갖고, 이 근방은 첫 좌표가 양수인 대표 $x$를 $(1 - t)x + te_1$을 노름으로 나눈 점으로 옮기면 $[e_1]$로 변형 수축됩니다. $e_4$의 근방은 $-e_4$를 뺀 것으로 잡습니다. 쐐기공간의 (4)에 의해 $\pi_1(\mathbb{R}\mathrm{P}^2 \vee \mathbb{S}^3)$은 원소가 둘인 군과 $\mathbb{S}^3$의 자명한 기본군의 자유곱이므로 원소가 둘인 군입니다. 따라서 호몰로지와 기본군을 모두 보아도 구별되지 않고 컵곱이 구별합니다.
:::

:::counterexample[한 점으로의 수축]
(3)에서 $m = 0$을 허락하면 거짓입니다. 한 점은 언제나 수축입니다. 증명에서는 $w_0 = 0$이라 $c = 1$을 얻는 단계가 막힙니다.
:::

:::counterexample[계수를 정수로 바꾸면]
(1)은 정수 계수에서 성립하지 않습니다. $H^1(\mathbb{R}\mathrm{P}^2; \mathbb{Z})$는 영가군이므로 $1$차 류의 거듭제곱으로는 $\mathbb{Z}_2$와 동형인 $H^2(\mathbb{R}\mathrm{P}^2; \mathbb{Z})$를 얻지 못합니다.
:::

## 확인 질문

:::check[곱이 영이 되는 차수]
$\mathbb{R}\mathrm{P}^5$에서 $w_5^2 \smile w_5^3$과 $w_5^3 \smile w_5^3$은 각각 $0$입니까?

---

앞의 것은 $w_5^5$이고 $5 \le 5$이므로 $0$이 아닙니다. 뒤의 것은 $w_5^6$이고 $H^6(\mathbb{R}\mathrm{P}^5)$가 영가군이므로 $0$입니다.
:::

:::check[일차원의 경우]
$n = 1$일 때 (1)은 원의 코호몰로지와 어떻게 맞습니까?

---

$\mathbb{R}\mathrm{P}^1$은 원과 위상동형이고 $H^*(\mathbb{R}\mathrm{P}^1) \cong \mathbb{Z}_2[T]/(T^2)$입니다. 원의 법 2 코호몰로지도 $1$과 $1$차 류 하나가 기저이고 $1$차 류의 제곱이 $0$입니다.
:::
