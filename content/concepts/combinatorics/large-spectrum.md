---
title: 큰 스펙트럼
title_en: Large Spectrum
aliases: [집합의 큰 스펙트럼, 큰 푸리에 계수의 집합, large spectrum, set of large Fourier coefficients]
kind: definition
field: combinatorics
msc: ["11B30", "43A25"]
level: undergrad
summary: 유한 아벨군의 부분집합 A 의 푸리에 계수의 절댓값이 가장 큰 값 |A| 의 η 배 이상인 지표 전체의 집합을 A 의 큰 스펙트럼이라 한다. 파스발 등식으로 그 원소의 개수를 누르고, 자명한 지표와 켤레를 품는다는 것과 나머지 계수의 네제곱의 합의 어림을 증명한다.
requires: [fourier-transform-on-finite-abelian-group, parseval-and-convolution-on-finite-abelian-group, group, number-groups, dual-group-of-finite-abelian-group, dual-group-examples, sum-over-a-finite-set, finite-sum-of-reals, modulus-of-complex-number, complex-conjugate, complex-field, indicator-function, sumset, number-of-elements-is-unique, image-of-finite-set, integers-modulo-n]
sources:
  - ref: green-ruzsa-freiman-theorem
    loc: "3. The Bogolyubov-Chang argument, Proposition 3.1 의 증명, p. 8; Proposition 3.2, p. 7"
    checked: original
    note: "출처는 A 의 푸리에 계수의 절댓값이 자명한 지표에서의 값의 일정한 배 이상인 지표의 집합을 Γ 로 두고, 파스발 등식에서 그 원소의 개수의 어림이 나온다고 적는다. (1)이 그 어림을 일반 η 로 적은 것이다. Proposition 3.2 는 같은 집합의 구조에 대한 더 강한 정리이고 이 항목은 그것을 다루지 않는다."
  - ref: zhang-roth-type-theorems
    loc: "4.2. Transference Principle in the Prime Case, p. 12"
    checked: original
    note: "함수 f 의 푸리에 계수의 절댓값이 δ 이상인 r 전체의 집합을 Spec(f, δ) 로 쓰고 large spectrum 이라 부르며, 보어 집합의 진동수 집합으로 쓴다. 문턱을 |A| 의 배수로 잡지 않고 수 δ 로 바로 정하는 것이 이 항목과 다르다."
  - ref: sanders-structure-of-set-addition
    loc: "10. Relative polynomial growth and Bohr sets, LSpec 의 정의, p. 25"
    checked: original
    note: "지표가 1 에 가까운 정도를 평균해서 재는 꼴로 큰 스펙트럼을 정하고, 그 조건이 정규화한 푸리에 계수의 절댓값의 제곱이 1 − ε²/2 이상이라는 것과 같다고 적는다. 문턱이 1 에 가까운 경우만 다루는 꼴이고, 두 원소의 곱이 다시 큰 스펙트럼에 드는 것을 삼각부등식으로 얻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 덧셈 표기로 쓰는 유한 [[group|아벨군]]이라 하자. 지표군 $\widehat{G}$와 $u_G$는 [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]], 푸리에 변환과 읽는 약속은 [[fourier-transform-on-finite-abelian-group|유한 아벨군 위의 푸리에 변환]], 지시함수 $\chi_A$는 [[indicator-function|지시함수]], $a + A$와 $-A$는 [[sumset|덧셈집합]]의 것이다.

**정의.** $A \subseteq G$이고 $\eta > 0$이 실수일 때
$$
\Lambda_\eta(A) = \{\lambda \in \widehat{G} : |\widehat{\chi_A}(\lambda)| \ge \eta\,|A|\}
$$
를 $A$의 문턱 $\eta$의 **큰 스펙트럼**(large spectrum)이라 한다. 선형사상이나 그래프의 스펙트럼과는 다른 것이다.

다음이 성립한다. 아래에서 $A, B \subseteq G$이고 $\eta > 0$이다.

1. (원소의 개수) $A \ne \emptyset$이면
   $$
   |\Lambda_\eta(A)| \le \frac{|G|}{\eta^2\,|A|}
   $$
   이다.
2. (자명한 지표와 문턱) $\eta \le 1$이면 $u_G \in \Lambda_\eta(A)$이다. $A \ne \emptyset$이고 $\eta > 1$이면 $\Lambda_\eta(A) = \emptyset$이다. $0 < \eta \le \eta'$이면 $\Lambda_{\eta'}(A) \subseteq \Lambda_\eta(A)$이다.
3. (켤레와 옮기기) $\lambda \in \Lambda_\eta(A)$이면 $\overline{\lambda} \in \Lambda_\eta(A)$이다. $a \in G$이면 $\Lambda_\eta(a + A) = \Lambda_\eta(-A) = \Lambda_\eta(A)$이다.
4. (나머지 계수)
   - (i)
     $$
     \begin{aligned}
     &\sum_{\lambda \in \widehat{G} - \Lambda_\eta(A)} |\widehat{\chi_A}(\lambda)|^2\,|\widehat{\chi_B}(\lambda)|^2 \\
     &\quad \le \eta^2\,|G|\,|A|^2\,|B|
     \end{aligned}
     $$
     이다.
   - (ii) $\eta \le 1$이면
     $$
     \begin{aligned}
     &\sum_{\lambda \in \widehat{G} - \Lambda_\eta(A)} |\widehat{\chi_A}(\lambda)|^4 \\
     &\quad \le \eta^2\,|A|^3\,(|G| - |A|)
     \end{aligned}
     $$
     이다.
5. (법 $N$의 정수) $N$이 자연수이고 $G = \mathbb{Z}_N$이며, 정수 $r$에 대한 $\lambda_r$가 [[dual-group-examples|지표군의 예]]의 (1)의 것이라 하자. 그러면 집합 $\{r \in \mathbb{Z} : 0 \le r \le N - 1,\ \lambda_r \in \Lambda_\eta(A)\}$의 원소의 개수는 $|\Lambda_\eta(A)|$이고, $\eta \le 1$이면 이 집합은 $0$을 원소로 갖는다.
:::

:::english
Let $G$ be a finite abelian group written additively. The character group $\widehat{G}$ and $u_G$ are as in the entry on the character group of a finite abelian group, the Fourier transform and the reading convention are as in the entry on the Fourier transform on a finite abelian group, the indicator function $\chi_A$ is as in the entry on indicator functions, and $a + A$, $-A$ are as in the entry on sumsets.

**Definition.** For $A \subseteq G$ and a real number $\eta > 0$, the set
$$
\Lambda_\eta(A) = \{\lambda \in \widehat{G} : |\widehat{\chi_A}(\lambda)| \ge \eta\,|A|\}
$$
is called the **large spectrum** of $A$ with threshold $\eta$. It is different from the spectrum of a linear map or of a graph.

The following hold. Below, $A, B \subseteq G$ and $\eta > 0$.

1. (Number of elements) If $A \ne \emptyset$, then
   $$
   |\Lambda_\eta(A)| \le \frac{|G|}{\eta^2\,|A|}.
   $$
2. (Trivial character and threshold) If $\eta \le 1$, then $u_G \in \Lambda_\eta(A)$. If $A \ne \emptyset$ and $\eta > 1$, then $\Lambda_\eta(A) = \emptyset$. If $0 < \eta \le \eta'$, then $\Lambda_{\eta'}(A) \subseteq \Lambda_\eta(A)$.
3. (Conjugation and translation) If $\lambda \in \Lambda_\eta(A)$, then $\overline{\lambda} \in \Lambda_\eta(A)$. If $a \in G$, then $\Lambda_\eta(a + A) = \Lambda_\eta(-A) = \Lambda_\eta(A)$.
4. (Remaining coefficients)
   - (i)
     $$
     \begin{aligned}
     &\sum_{\lambda \in \widehat{G} - \Lambda_\eta(A)} |\widehat{\chi_A}(\lambda)|^2\,|\widehat{\chi_B}(\lambda)|^2 \\
     &\quad \le \eta^2\,|G|\,|A|^2\,|B|.
     \end{aligned}
     $$
   - (ii) If $\eta \le 1$, then
     $$
     \begin{aligned}
     &\sum_{\lambda \in \widehat{G} - \Lambda_\eta(A)} |\widehat{\chi_A}(\lambda)|^4 \\
     &\quad \le \eta^2\,|A|^3\,(|G| - |A|).
     \end{aligned}
     $$
5. (Integers modulo $N$) Let $N$ be a natural number, $G = \mathbb{Z}_N$, and for an integer $r$ let $\lambda_r$ be as in (1) of the entry on examples of character groups. Then the number of elements of the set $\{r \in \mathbb{Z} : 0 \le r \le N - 1,\ \lambda_r \in \Lambda_\eta(A)\}$ is $|\Lambda_\eta(A)|$, and if $\eta \le 1$, then this set has $0$ as an element.
:::

## 직관

음악을 저장할 때 소리가 큰 진동수 몇 개만 남기고 나머지를 버려도 원래 소리와 비슷하게 들립니다. 집합의 지시함수를 푸리에 계수로 나누어 볼 때도 같은 일을 하고 싶습니다. 큰 스펙트럼은 남길 진동수의 목록입니다.

이 목록이 쓸모 있으려면 짧아야 합니다. (1)이 그것을 보장합니다. 계수의 제곱을 모두 더한 값은 $|G|\,|A|$로 정해져 있고, 목록에 든 지표는 하나마다 $\eta^2|A|^2$ 이상을 차지하므로 많이 들어갈 수 없습니다. $A$가 $G$의 일정한 비율 $\alpha$를 차지하면 목록의 길이는 $\frac{1}{\eta^2\alpha}$ 이하이고, 이 수는 $G$가 아무리 커져도 그대로입니다.

버린 계수들도 하나하나는 작지만 개수가 많습니다. 그래도 네제곱의 합으로 재면 (4)처럼 작습니다. 큰 스펙트럼을 쓰는 증명은 보통 목록에 든 지표를 하나씩 다루고 나머지를 (4)로 한꺼번에 누릅니다.

## 성질의 증명

:::proof
[[fourier-transform-on-finite-abelian-group|유한 아벨군 위의 푸리에 변환]]의 (3)과 (5)에 의해 $\widehat{\chi_A}(u_G) = |A|$이고 모든 $\lambda \in \widehat{G}$에서 $|\widehat{\chi_A}(\lambda)| \le |A|$이다. [[parseval-and-convolution-on-finite-abelian-group|유한 아벨군 위의 파스발 등식과 합성곱]]의 (1)에 의해 $\sum_{\lambda \in \widehat{G}} |\widehat{\chi_A}(\lambda)|^2 = |G|\,|A|$이다.

**(1)** $\lambda \in \Lambda_\eta(A)$이면 $|\widehat{\chi_A}(\lambda)|^2 \ge \eta^2\,|A|^2$이다. 파스발 등식의 합에서 $\Lambda_\eta(A)$의 항만 남기면([[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (ii), (iv)와 (5)의 (iii))
$$
|\Lambda_\eta(A)|\,\eta^2\,|A|^2 \le |G|\,|A|
$$
이다. $A \ne \emptyset$이므로 양변을 양수 $\eta^2\,|A|^2$으로 나눈다.

**(2)** $\eta \le 1$이면 $|\widehat{\chi_A}(u_G)| = |A| \ge \eta\,|A|$이다. $A \ne \emptyset$이고 $\eta > 1$이면 모든 $\lambda$에서 $|\widehat{\chi_A}(\lambda)| \le |A| < \eta\,|A|$이다. $\eta \le \eta'$이면 $\eta\,|A| \le \eta'\,|A|$이므로 마지막 문장이 나온다.

**(3)** $\chi_A$는 실숫값이므로 유한 아벨군 위의 푸리에 변환의 (4)의 (iv)에 의해 $|\widehat{\chi_A}(\overline{\lambda})| = |\widehat{\chi_A}(\lambda)|$이다. $\chi_{a + A}(x) = \chi_A(x - a)$이므로 같은 항목의 (4)의 (i)에 의해 $|\widehat{\chi_{a + A}}(\lambda)| = |\widehat{\chi_A}(\lambda)|$이고, 파스발 등식과 합성곱의 (4)에 의해 $|\widehat{\chi_{-A}}(\lambda)| = |\widehat{\chi_A}(\lambda)|$이다. 또 $|a + A| = |-A| = |A|$이다([[sumset|덧셈집합]]의 (3)의 (iii)).

**(4)** (i) $\lambda \notin \Lambda_\eta(A)$이면 $|\widehat{\chi_A}(\lambda)|^2 \le \eta^2\,|A|^2$이다. 따라서 왼쪽 변은 $\eta^2\,|A|^2 \sum_{\lambda \in \widehat{G}} |\widehat{\chi_B}(\lambda)|^2$ 이하이고, 이 합은 $|G|\,|B|$이다. (ii) (2)에 의해 $u_G \in \Lambda_\eta(A)$이므로, $\Lambda_\eta(A)$ 밖의 $|\widehat{\chi_A}(\lambda)|^2$의 합은 $|G|\,|A| - |A|^2$ 이하이다. 각 항에서 $|\widehat{\chi_A}(\lambda)|^4 \le \eta^2\,|A|^2\,|\widehat{\chi_A}(\lambda)|^2$이므로 왼쪽 변은 $\eta^2\,|A|^2\,|A|\,(|G| - |A|)$ 이하이다.

**(5)** 지표군의 예의 (1)의 (i)에 의해 $r$를 $\lambda_r$로 보내는 함수는 $\{0, 1, \dots, N - 1\}$에서 $\widehat{G}$로의 전단사이고, 문제의 집합은 이 함수로 $\Lambda_\eta(A)$에 보내지는 $r$ 전체이다. 따라서 두 집합의 원소의 개수가 같다([[image-of-finite-set|유한집합의 상]]의 (2)). $\lambda_0 = u_G$이므로 (2)에서 마지막 문장이 나온다.
:::

## 예시와 반례

:::example[법 6의 정수의 부분군]
$G = \mathbb{Z}_6$, $A = \{[0], [3]\}$이라 합시다. $\widehat{\chi_A}(\lambda_r) = 1 + (-1)^r$이므로 $r$가 짝수이면 $2$, 홀수이면 $0$입니다. 따라서 $0 < \eta \le 1$인 모든 $\eta$에서 $\Lambda_\eta(A) = \{\lambda_0, \lambda_2, \lambda_4\}$입니다. (1)의 오른쪽은 $\frac{6}{2\eta^2} = \frac{3}{\eta^2}$이고, $\eta = 1$이면 등호입니다.
:::

:::example[법 5의 정수의 두 원소짜리 집합]
$G = \mathbb{Z}_5$, $A = \{[0], [1]\}$이면 $|\widehat{\chi_A}(\lambda_r)| = 2\bigl|\cos\frac{\pi r}{5}\bigr|$이고, $r = 0, 1, 2, 3, 4$에서 약 $2$, $1.618$, $0.618$, $0.618$, $1.618$입니다. $\eta = \frac{1}{2}$이면 $\Lambda_\eta(A) = \{\lambda_0, \lambda_1, \lambda_4\}$이고, $\lambda_4 = \overline{\lambda_1}$입니다. (1)의 오른쪽은 $\frac{5}{2/4} = 10$이어서 이 경우에는 어림이 느슨합니다.
:::

:::counterexample[공집합에서의 (1)]
$A = \emptyset$이면 모든 지표에서 $|\widehat{\chi_A}(\lambda)| = 0 \ge \eta \cdot 0$이므로 $\Lambda_\eta(\emptyset) = \widehat{G}$입니다. (1)의 오른쪽은 분모가 $0$이어서 뜻이 없습니다. (2)의 둘째 문장에서 $A \ne \emptyset$을 뺄 수 없는 것도 이 때문입니다.
:::

:::counterexample[부분군이 아닌 큰 스펙트럼]
위의 부분군의 예에서는 $\Lambda_\eta(A)$가 $\widehat{G}$의 부분군이었지만 늘 그렇지는 않습니다. 법 $5$의 정수의 예에서 $\Lambda_{1/2}(A) = \{\lambda_0, \lambda_1, \lambda_4\}$는 $\lambda_1\lambda_1 = \lambda_2$를 원소로 갖지 않습니다.
:::

## 확인 질문

:::check[$A = \{[0]\} \subseteq \mathbb{Z}_N$이면 $\Lambda_1(A)$는 무엇일까요?]
모든 지표에서 계수가 $1 = |A|$이므로 $\Lambda_1(A) = \widehat{\mathbb{Z}_N}$이고 원소가 $N$개입니다. (1)의 오른쪽도 $\frac{N}{1 \cdot 1} = N$이므로 등호입니다. 한 점에 모인 집합은 푸리에 쪽에서 가장 넓게 퍼집니다.
:::

:::check[$|A| = \frac{1}{10}|G|$이고 $\eta = \frac{1}{2}$이면 $\Lambda_\eta(A)$의 원소는 많아야 몇 개일까요?]
(1)에 의해 $\frac{|G|}{\frac{1}{4} \cdot \frac{1}{10}|G|} = 40$개 이하입니다. $G$의 원소가 몇 개이든 같은 답입니다.
:::
