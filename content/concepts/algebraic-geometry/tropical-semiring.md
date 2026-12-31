---
title: 열대 반환
title_en: Tropical Semiring
aliases: [트로피컬 반환, 최소–덧셈 대수, 열대 덧셈, 열대 곱셈, tropical semiring, min-plus algebra, tropical addition, tropical multiplication]
kind: definition
field: algebraic-geometry
msc: ["14T10", "15A80"]
level: undergrad
summary: 실수에 무한대라는 원소 하나를 더한 집합에서 덧셈을 최솟값으로, 곱셈을 보통의 덧셈으로 정한 것이 열대 반환이다. 결합법칙, 교환법칙, 분배법칙이 성립하고 덧셈의 역원은 없으며, 합의 거듭제곱은 거듭제곱의 합이다.
requires: [real-number-arithmetic, order-properties-of-reals, finite-set, image-of-finite-set, maximum-of-finite-set, sum-over-a-finite-set, mathematical-induction]
sources:
  - ref: speyer-sturmfels-tropical-mathematics
    loc: "1 절 Arithmetic, p.1–3"
    checked: original
    note: "출처는 실수 전체와 무한대를 합한 집합에 최솟값과 덧셈을 주어 tropical semiring 이라 하고, 교환법칙과 분배법칙과 두 항등원을 예와 함께 적는다. (4)의 (iii)을 출처는 p.3 에서 'Freshman’s Dream' 이라 부르고 3 제곱에서 확인한다. 곱셈의 항등원의 식은 p.2 에 x ⊙ 0 = 0 으로 인쇄되어 있고, 이 항목은 (1)의 (iii)에서 x ⊙ 0 = x 로 적는다. 예시 '열대 이항정리'는 p.3 의 열대 파스칼 삼각형과 3 제곱의 전개와 같은 발상이고, 확인 질문 '$4 \\oplus x = 6$인 $x \\in \\mathbb{R}_\\infty$가 있습니까? $4 \\odot x = 6$은 어떻습니까?'의 앞 물음은 p.2 의 3 ⊕ x = 10 에 해가 없다는 것과 같은 발상이다. 한국어 이름 열대 반환은 이 사이트가 정한 것이다. 무한대와의 대소와 계산, 빈 합과 빈 곱의 약속을 진술에 모두 적은 것은 뒤에서 인용하기 위해서이다."
  - ref: maclagan-introduction-to-tropical-geometry
    loc: "1 절, Definition 1.1 과 그 다음 두 문단, Example 1.2 뒤의 문단, p.2"
    checked: original
    note: "출처는 곱셈을 ⊗ 로 쓴다. 덧셈의 역원을 뺀 환의 공리가 모두 성립하므로 semiring 이라 한다고 적고, 합의 거듭제곱에 관한 (4)의 (iii)도 'Freshman’s dream' 이라는 이름으로 적는다. x ⊕ 2 = 5 에 해가 없다는 것을 들어 다항식의 방정식을 푸는 뜻을 새로 정해야 한다고 말한다."
  - ref: brugalle-et-al-tropical-geometry
    loc: "1.1 절 Tropical semi-field, p.3, 연습문제 1 의 (1), p.6"
    checked: original
    note: "출처는 최댓값 규약이고 부호를 바꾸어 읽는다. 덧셈의 역원을 뺀 체의 공리가 모두 성립하므로 semi-field 라 부르고, 덧셈이 멱등이어서 원소를 더 넣어도 뺄셈을 만들 수 없다고 적는다. 멱등이면 왜 덧셈의 역원이 있을 수 없는지는 연습문제 1 의 (1)로 묻는다. (2)와 같은 발상이다. (4)의 (iii)은 계산의 보기 가운데 하나로 적혀 있다."
  - ref: grigg-manwaring-tropical-algebra
    loc: "1 절, Definition 1.1 과 그 다음 문단, p.2"
    checked: original
    note: "출처는 유리수에 무한대를 더한 집합에서 같은 연산을 정하고, 덧셈의 역원은 없지만 a 의 곱셈의 역원은 보통의 −a 라고 적는다. (3)에 해당한다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$\infty$는 실수가 아닌 기호 하나이다. $\mathbb{R}_\infty = \mathbb{R} \cup \{\infty\}$로 두고, 실수의 덧셈([[real-number-arithmetic|실수의 계산 법칙]])과 순서([[order-properties-of-reals|실수의 순서의 성질]])를 다음과 같이 넓힌다.

- 모든 $x \in \mathbb{R}_\infty$에서 $x \le \infty$이다. $\infty \le x$인 것은 정확히 $x = \infty$일 때이다. $x < y$는 $x \le y$이고 $x \ne y$라는 뜻이다.
- 모든 $x \in \mathbb{R}_\infty$에서 $x + \infty = \infty + x = \infty$이다.

**열대 연산.** $x, y \in \mathbb{R}_\infty$에 대하여
$$
\begin{aligned}
x \oplus y &= \min\{x, y\}, \\
x \odot y &= x + y
\end{aligned}
$$
로 정한다. $\min\{x, y\}$는 $x$와 $y$ 가운데 둘 다보다 작거나 같은 쪽이다. $\oplus$를 **열대 덧셈**(tropical addition), $\odot$를 **열대 곱셈**(tropical multiplication)이라 하고, 이 두 연산을 갖는 $\mathbb{R}_\infty$를 **열대 반환**(tropical semiring)이라 한다. 식에서는 $\odot$를 $\oplus$보다 먼저 계산한다. 이 강의에서 $\oplus$와 $\odot$는 언제나 열대 연산이다.

**거듭제곱.** $x \in \mathbb{R}_\infty$이고 $k \ge 0$이 정수이면 $x^{\odot 0} = 0$, $x^{\odot (k + 1)} = x^{\odot k} \odot x$로 정한다. 곧 $x$가 실수이면 $x^{\odot k} = kx$이고, $k \ge 1$이면 $\infty^{\odot k} = \infty$이며, $\infty^{\odot 0} = 0$이다.

**유한 합과 유한 곱.** $I$가 [[finite-set|유한집합]]이고 $i \in I$마다 $u_i \in \mathbb{R}_\infty$가 정해져 있다고 하자. $I \ne \emptyset$이면 $\bigoplus_{i \in I} u_i$는 $u_i$들 가운데 가장 작은 것이고, $\bigoplus_{i \in \emptyset} u_i = \infty$이다. $\bigodot_{i \in I} u_i$는 $u_i$가 모두 실수이면 [[sum-over-a-finite-set|유한집합 위의 합]] $\sum_{i \in I} u_i$이고, $u_i = \infty$인 $i$가 있으면 $\infty$이다. 특히 $\bigodot_{i \in \emptyset} u_i = 0$이다.

다음이 성립한다. 아래에서 $x, y, z, a \in \mathbb{R}_\infty$이고 $j, k \ge 0$은 정수이다.

1. (계산 법칙)
   - (i) $x \oplus y = y \oplus x$, $(x \oplus y) \oplus z = x \oplus (y \oplus z)$, $x \odot y = y \odot x$, $(x \odot y) \odot z = x \odot (y \odot z)$이다.
   - (ii) (분배법칙) $x \odot (y \oplus z) = (x \odot y) \oplus (x \odot z)$이다.
   - (iii) $x \oplus \infty = x$이고 $x \odot 0 = x$이며 $x \odot \infty = \infty$이다.
2. (멱등과 덧셈의 역원) $x \oplus x = x$이다. $x \oplus y = x$인 것은 정확히 $x \le y$일 때이다. $x \oplus y = \infty$인 것은 정확히 $x = y = \infty$일 때이다. 따라서 $a$가 실수이면 $a \oplus x = \infty$인 $x$는 없다.
3. (곱셈의 역원) $a$가 실수이면 $a \odot (-a) = 0$이고, $a \odot x = y$인 $x \in \mathbb{R}_\infty$는 $(-a) \odot y$ 하나뿐이다. $\infty \odot x = 0$인 $x$는 없다.
4. (거듭제곱)
   - (i) $x^{\odot (j + k)} = x^{\odot j} \odot x^{\odot k}$이고 $(x^{\odot j})^{\odot k} = x^{\odot jk}$이다.
   - (ii) $(x \odot y)^{\odot k} = x^{\odot k} \odot y^{\odot k}$이다.
   - (iii) $(x \oplus y)^{\odot k} = x^{\odot k} \oplus y^{\odot k}$이다.
5. (유한 합) $I$, $J$는 유한집합이고 $u_i, v_j, w_{i,j} \in \mathbb{R}_\infty$ ($i \in I$, $j \in J$)이다.
   - (i) $a \le \bigoplus_{i \in I} u_i$인 것은 정확히 모든 $i \in I$에서 $a \le u_i$일 때이다.
   - (ii) $x \le y$이면 $x \oplus z \le y \oplus z$이고 $x \odot z \le y \odot z$이다.
   - (iii) $\bigoplus_{i \in I} \bigoplus_{j \in J} w_{i,j} = \bigoplus_{(i,j) \in I \times J} w_{i,j} = \bigoplus_{j \in J} \bigoplus_{i \in I} w_{i,j}$이다.
   - (iv) $a \odot \bigoplus_{i \in I} u_i = \bigoplus_{i \in I} (a \odot u_i)$이고
     $$
     \begin{aligned}
     &\Bigl(\bigoplus_{i \in I} u_i\Bigr) \odot \Bigl(\bigoplus_{j \in J} v_j\Bigr) \\
     &\quad = \bigoplus_{(i,j) \in I \times J} (u_i \odot v_j)
     \end{aligned}
     $$
     이다.
:::

:::english
$\infty$ is a single symbol that is not a real number. Put $\mathbb{R}_\infty = \mathbb{R} \cup \{\infty\}$ and extend the addition and the order of the real numbers as follows.

- $x \le \infty$ for all $x \in \mathbb{R}_\infty$. We have $\infty \le x$ exactly when $x = \infty$. $x < y$ means that $x \le y$ and $x \ne y$.
- $x + \infty = \infty + x = \infty$ for all $x \in \mathbb{R}_\infty$.

**Tropical operations.** For $x, y \in \mathbb{R}_\infty$ define
$$
\begin{aligned}
x \oplus y &= \min\{x, y\}, \\
x \odot y &= x + y.
\end{aligned}
$$
Here $\min\{x, y\}$ is the one of $x$ and $y$ that is less than or equal to both. $\oplus$ is called **tropical addition** and $\odot$ **tropical multiplication**, and $\mathbb{R}_\infty$ with these two operations is called the **tropical semiring**. In expressions $\odot$ is evaluated before $\oplus$. In this course $\oplus$ and $\odot$ always denote the tropical operations.

**Powers.** For $x \in \mathbb{R}_\infty$ and an integer $k \ge 0$ define $x^{\odot 0} = 0$ and $x^{\odot (k + 1)} = x^{\odot k} \odot x$. That is, $x^{\odot k} = kx$ if $x$ is real, $\infty^{\odot k} = \infty$ if $k \ge 1$, and $\infty^{\odot 0} = 0$.

**Finite sums and finite products.** Let $I$ be a finite set and let $u_i \in \mathbb{R}_\infty$ be given for each $i \in I$. If $I \ne \emptyset$, then $\bigoplus_{i \in I} u_i$ is the smallest of the $u_i$, and $\bigoplus_{i \in \emptyset} u_i = \infty$. $\bigodot_{i \in I} u_i$ is the sum $\sum_{i \in I} u_i$ over the finite set $I$ if all $u_i$ are real, and it is $\infty$ if $u_i = \infty$ for some $i$. In particular $\bigodot_{i \in \emptyset} u_i = 0$.

The following hold. Below, $x, y, z, a \in \mathbb{R}_\infty$ and $j, k \ge 0$ are integers.

1. (Laws of calculation)
   - (i) $x \oplus y = y \oplus x$, $(x \oplus y) \oplus z = x \oplus (y \oplus z)$, $x \odot y = y \odot x$, $(x \odot y) \odot z = x \odot (y \odot z)$.
   - (ii) (Distributive law) $x \odot (y \oplus z) = (x \odot y) \oplus (x \odot z)$.
   - (iii) $x \oplus \infty = x$, $x \odot 0 = x$ and $x \odot \infty = \infty$.
2. (Idempotence and additive inverses) $x \oplus x = x$. We have $x \oplus y = x$ exactly when $x \le y$. We have $x \oplus y = \infty$ exactly when $x = y = \infty$. Hence if $a$ is real, there is no $x$ with $a \oplus x = \infty$.
3. (Multiplicative inverses) If $a$ is real, then $a \odot (-a) = 0$, and the only $x \in \mathbb{R}_\infty$ with $a \odot x = y$ is $(-a) \odot y$. There is no $x$ with $\infty \odot x = 0$.
4. (Powers)
   - (i) $x^{\odot (j + k)} = x^{\odot j} \odot x^{\odot k}$ and $(x^{\odot j})^{\odot k} = x^{\odot jk}$.
   - (ii) $(x \odot y)^{\odot k} = x^{\odot k} \odot y^{\odot k}$.
   - (iii) $(x \oplus y)^{\odot k} = x^{\odot k} \oplus y^{\odot k}$.
5. (Finite sums) $I$, $J$ are finite sets and $u_i, v_j, w_{i,j} \in \mathbb{R}_\infty$ ($i \in I$, $j \in J$).
   - (i) $a \le \bigoplus_{i \in I} u_i$ exactly when $a \le u_i$ for all $i \in I$.
   - (ii) If $x \le y$, then $x \oplus z \le y \oplus z$ and $x \odot z \le y \odot z$.
   - (iii) $\bigoplus_{i \in I} \bigoplus_{j \in J} w_{i,j} = \bigoplus_{(i,j) \in I \times J} w_{i,j} = \bigoplus_{j \in J} \bigoplus_{i \in I} w_{i,j}$.
   - (iv) $a \odot \bigoplus_{i \in I} u_i = \bigoplus_{i \in I} (a \odot u_i)$ and
     $$
     \begin{aligned}
     &\Bigl(\bigoplus_{i \in I} u_i\Bigr) \odot \Bigl(\bigoplus_{j \in J} v_j\Bigr) \\
     &\quad = \bigoplus_{(i,j) \in I \times J} (u_i \odot v_j).
     \end{aligned}
     $$
:::

## 직관

집에서 역까지 가는 길이 두 갈래이고, 역에서 회사까지 가는 길이 하나라고 합시다. 이어지는 두 구간의 시간은 더하고, 갈래가 있으면 시간이 적은 쪽을 고릅니다. 이어 붙이기가 $\odot$이고 고르기가 $\oplus$입니다. 두 갈래 가운데 먼저 고르고 뒤 구간을 더하든, 뒤 구간을 각각 더한 다음 고르든 답이 같다는 것이 분배법칙입니다.

$\infty$는 "길이 없다"에 해당합니다. 없는 길을 갈래에 넣어도 고르는 결과는 그대로이고($x \oplus \infty = x$), 도중에 없는 길이 하나라도 끼면 전체가 갈 수 없는 길이 됩니다($x \odot \infty = \infty$). 곱셈의 항등원이 $1$이 아니라 $0$이라는 점은 자주 헷갈립니다. 아무 데도 가지 않는 데 드는 시간이 $0$이기 때문입니다.

잃는 것은 뺄셈입니다. 작은 쪽을 고르고 나면 큰 쪽이 얼마였는지는 알 수 없습니다. 그래서 $3 \oplus x = 3$에서 $x$를 되찾을 수 없고, $3 \oplus x = \infty$에는 답이 없습니다. 대신 얻는 것이 (4)의 (iii)입니다. 두 수 가운데 작은 쪽의 $k$배는 $k$배한 두 수 가운데 작은 쪽이므로, 보통의 계산에서는 틀린 식 "합의 거듭제곱은 거듭제곱의 합"이 여기에서는 참입니다.

## 성질의 증명

:::proof
**(가) 순서.** 넓힌 $\le$에 대해서도 $x \le x$이고, $x \le y$이고 $y \le x$이면 $x = y$이며, $x \le y$이고 $y \le z$이면 $x \le z$이고, $x \le y$이거나 $y \le x$이다. 셋이 모두 실수이면 실수의 순서의 성질의 (1)이고, $\infty$가 들어 있으면 정한 것에서 바로 나온다. 예컨대 셋째에서 $x = \infty$이면 $y = \infty$, 따라서 $z = \infty$이고, $z = \infty$이면 결론은 늘 참이며, $z$가 실수이면 $y$와 $x$도 실수이다. 따라서 $\min\{x, y\}$는 하나로 정해진다. $I \ne \emptyset$일 때 $u_i$들 가운데 가장 작은 것도 있다. $u_i$가 모두 $\infty$이면 $\infty$이고, 아니면 실수인 $u_i$ 전체의 집합이 공집합이 아닌 유한집합이므로([[image-of-finite-set|유한집합의 상]]) 그 [[maximum-of-finite-set|최솟값]]이다.

**(나) 덧셈과 순서.** $y \le z$이면 $x + y \le x + z$이다. $x = \infty$이거나 $z = \infty$이면 오른쪽이 $\infty$이고, 아니면 셋 다 실수여서 실수의 순서의 성질의 (2)이다. $a$가 실수이면 거꾸로 $a + y \le a + z$에서 양변에 $-a$를 더해 $y \le z$를 얻는다. 넓힌 덧셈은 교환법칙과 결합법칙을 만족하고 $x + 0 = x$이다. 항에 $\infty$가 있으면 양변이 $\infty$이고, 없으면 실수의 계산 법칙이다.

**(다) 아래에서 재기.** $I \ne \emptyset$이면 $\bigoplus_{i \in I} u_i$는 모든 $u_i$보다 작거나 같고 $u_i$ 가운데 하나이다. 따라서 (가)에 의해 $a \le \bigoplus_{i \in I} u_i$인 것은 정확히 모든 $i \in I$에서 $a \le u_i$일 때이다. $I = \emptyset$이면 두 조건이 모두 참이다. 이것이 (5)의 (i)이다. 특히 $a \le x \oplus y$인 것은 정확히 $a \le x$이고 $a \le y$일 때이다. 또 $p, q \in \mathbb{R}_\infty$이고 모든 $a \in \mathbb{R}_\infty$에서 "$a \le p$"와 "$a \le q$"가 같은 말이면, $a = p$와 $a = q$를 넣어 $p \le q$, $q \le p$, 곧 $p = q$를 얻는다.

**(1)의 증명.** $\oplus$의 교환법칙은 정의에서 나온다. $a \le (x \oplus y) \oplus z$와 $a \le x \oplus (y \oplus z)$는 (다)에 의해 둘 다 $a \le x$, $a \le y$, $a \le z$가 모두 성립한다는 말이므로 두 수는 같다. $\odot$의 두 법칙과 (iii)의 뒤 두 식은 (나)와 정의에서 나오고, $x \le \infty$이므로 $x \oplus \infty = x$이다. (ii)를 보이자. $\oplus$의 교환법칙에 의해 $y \le z$라 해도 된다. 그러면 왼쪽은 $x + y$이고, (나)에 의해 $x + y \le x + z$이므로 오른쪽도 $x + y$이다.

**(2)의 증명.** 앞의 두 문장은 $\min$의 정의에서 나온다. $x \oplus y = \infty$이면 (다)에 의해 $\infty \le x$, $\infty \le y$이므로 $x = y = \infty$이고, 역은 분명하다.

**(3)의 증명.** $a + (-a) = 0$이다. $a \odot x = y$이면 양변에 $-a$를 더해 $x = (-a) \odot y$이고, 거꾸로 $a \odot ((-a) \odot y) = y$이다. $\infty \odot x = \infty \ne 0$이다.

**(4)의 증명.** $x$와 $y$가 실수이면 (i)과 (ii)는 $(j + k)x = jx + kx$, $k(jx) = (jk)x$, $k(x + y) = kx + ky$이다. $x = \infty$라 하자. (i)의 첫 식은 $j = k = 0$이면 양변이 $0$이고, 아니면 양변이 $\infty$이다. 둘째 식은 $j = 0$이거나 $k = 0$이면 양변이 $0$이고, 아니면 양변이 $\infty$이다. (ii)에서 $x$나 $y$가 $\infty$이면 $k = 0$일 때 양변이 $0$이고 $k \ge 1$일 때 양변이 $\infty$이다.

(iii)을 보인다. $x \le y$라 해도 된다. 그러면 왼쪽은 $x^{\odot k}$이다. (나)를 되풀이해 쓰면 $k$에 대한 [[mathematical-induction|귀납법]]에 의해 $x^{\odot k} \le y^{\odot k}$이다. $k = 0$이면 둘 다 $0$이고, $x^{\odot k} \le y^{\odot k}$이면 $x^{\odot k} + x \le y^{\odot k} + x \le y^{\odot k} + y$이기 때문이다. 따라서 오른쪽도 $x^{\odot k}$이다.

**(5)의 증명.** (i)은 (다)이다. (ii)의 둘째 부등식은 (나)이다. 첫째는 $x \oplus z \le x \le y$이고 $x \oplus z \le z$이므로 (다)에서 나온다. (iii)에서 $a$가 세 수 가운데 어느 것보다 작거나 같다는 것은 (i)에 의해 모두 "모든 $i \in I$와 $j \in J$에서 $a \le w_{i,j}$"라는 말이다. 따라서 (다)에 의해 셋은 같다.

(iv)의 첫 식을 보인다. $I = \emptyset$이거나 $a = \infty$이면 양변이 $\infty$이다. $I \ne \emptyset$이고 $a$가 실수이며 $\bigoplus_{i \in I} u_i = u_{i_0}$이라 하자. 모든 $i$에서 $u_{i_0} \le u_i$이므로 (나)에 의해 $a + u_{i_0} \le a + u_i$이고, 오른쪽은 $a + u_{i_0}$이다. 둘째 식은 첫 식을 두 번 쓰고 (iii)을 쓴 것이다. $V = \bigoplus_{j \in J} v_j$라 하면
$$
\begin{aligned}
\Bigl(\bigoplus_{i \in I} u_i\Bigr) \odot V &= \bigoplus_{i \in I} (u_i \odot V) \\
&= \bigoplus_{i \in I} \bigoplus_{j \in J} (u_i \odot v_j)
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[두 갈래 길의 계산]
$(5 \oplus 8) \odot 4 = 5 \odot 4 = 9$이고 $(5 \odot 4) \oplus (8 \odot 4) = 9 \oplus 12 = 9$입니다. 또 $(2 \oplus (-1))^{\odot 3} = (-1)^{\odot 3} = -3$이고 $2^{\odot 3} \oplus (-1)^{\odot 3} = 6 \oplus (-3) = -3$입니다. $2^{\odot 3}$은 $8$이 아니라 $2 + 2 + 2 = 6$입니다.
:::

:::example[열대 이항정리]
$x$, $y$가 실수일 때 $(x \oplus y) \odot (x \oplus y)$를 분배법칙으로 펼치면 $x^{\odot 2} \oplus (x \odot y) \oplus y^{\odot 2}$, 곧 $\min\{2x,\ x + y,\ 2y\}$입니다. (4)의 (iii)에 의하면 이것은 $\min\{2x, 2y\}$와 같습니다. 가운데 항 $x + y$는 $2x$와 $2y$의 평균이므로 둘 가운데 작은 쪽보다 작을 수 없고, 있으나 없으나 최솟값은 같습니다.
:::

:::counterexample[덧셈에서 지울 수 없는 예]
$3 \oplus 5 = 3 \oplus 9 = 3$이지만 $5 \ne 9$입니다. 양변의 $3 \oplus$를 지울 수 없습니다. 반면에 $3 \odot x = 3 \odot y$이면 (3)에 의해 $x = y$입니다.
:::

:::counterexample[거꾸로 된 분배법칙]
$x \oplus (y \odot z)$와 $(x \oplus y) \odot (x \oplus z)$는 다를 수 있습니다. $x = 1$, $y = z = 2$이면 앞은 $\min\{1, 4\} = 1$이고 뒤는 $1 + 1 = 2$입니다.
:::

## 확인 질문

:::check[$4 \oplus x = 6$인 $x \in \mathbb{R}_\infty$가 있습니까? $4 \odot x = 6$은 어떻습니까?]
앞의 것은 없습니다. (5)의 (i)에 의해 $6 = 4 \oplus x$이면 $6 \le 4$여야 하는데 이것은 거짓입니다. 뒤의 것은 (3)에 의해 $x = (-4) \odot 6 = 2$ 하나뿐입니다.
:::

:::check[$1 \odot 1 \odot 1$과 $1 \oplus 1 \oplus 1$은 얼마입니까?]
$1 \odot 1 \odot 1 = 1 + 1 + 1 = 3$이고 $1 \oplus 1 \oplus 1 = 1$입니다. $1$은 열대 곱셈의 항등원이 아니므로 $1 \odot 1 \odot 1$은 $1$이 아닙니다.
:::
